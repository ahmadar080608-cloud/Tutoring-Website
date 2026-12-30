/* Interactive animations. Each entry: { title, help, init(containerElement) }.
   Add a new one here, then put anim:"its-id" on any topic in js/data. */
(function(){
/* The look: soft, friendly colours that all the animations share. The drawings below were made with stronger ones,
   so SOFT swaps each of those for its softer version whenever something is drawn. Words keep a darker version so they're easy to read. */
const C={g:"#0b4848",g2:"#0f6b66",g3:"#7ab5ac",coral:"#e8674a",coralD:"#c2492d",grid:"#efe8df",ink:"#22201c",muted:"#655d52",bg:"#f6f3ec",blue:"#2b66b8",purple:"#7a4fa3",amber:"#e0a126"};
const P0={ink:"#35122b",teal:"#08767a",red:"#c8371f",pink:"#f0a090",orange:"#e0a21a",purple:"#8a3f74",grey:"#a58b98",blue:"#2e6fa3",green:"#4f9a45",dark:"#5b3a50",line:"#e6b9b2"};
const SOFT={};[[P0.ink,"22201c 26282a 2c2a27 33302c 333 111827 222"],[P0.dark,"4a4744 3b3935 4b4f52 3f4447 4d5255 5d5449 6d6558 6d5d55 4b3a2e 555 5b5650"],
[P0.teal,"0f6b66 0b4848 0f5c5c 08767a 3aa676"],[P0.red,"cf3b2a d2402f c2392d d23c2a d03a28 d23c2a c0392b c2492d e2452f e5484d d2402f b3361d d03060 a33"],["#d9563d","e8674a e2604c f0906f"],[P0.orange,"e0a126 f0b429 f2ad4b f6c445 e0a020 b57a0e"],
[P0.blue,"2b66b8 3558b8 3d57b5 2f6fd6 3f6fc0 3f86d0 3b6fd0 5d7fd6 3a86c8"],[P0.purple,"7a4fa3 7b5ea7 5a4fcf 6a4fb0"],[P0.green,"3f9a55 4f9a55 3f8a4d 2d6f40 4f9a50 5e9450 3a9d5d 43a047"],
[P0.grey,"7d766b a39b8d 9aa3a8 8f989c a9b2b7 6f7a80 7f8d95"],["#c9b9c0","8d999c a9b5bc 9fb4bf"],[P0.line,"cfc6b6 d9d1c3 d9cfbd ddd4c4"],["#8f7a87","5d6a70 6d777d 7a7f82 7d868b"],["#6b4a60","655d52"],["#fde6e2","f6f3ec"],["#f4d3cd","efe8df"]].forEach(([to,from])=>from.split(" ").forEach(h=>SOFT["#"+h]=to));
const WORDS={"#0f6b66":"#08767a","#0b4848":"#08767a","#e8674a":"#c04a30","#e0a126":"#946200","#8a5e05":"#8a5e05","#2b66b8":"#2f69b8","#7a4fa3":"#6655c0"};["cf3b2a","d2402f","c2392d","c2492d","d03a28","e5484d","c0392b"].forEach(h=>WORDS["#"+h]="#c23f2b");["3f9a55","4f9a55","3f8a4d","5e9450","2d6f40"].forEach(h=>WORDS["#"+h]="#3c7a2a");
let words=false;const HALO=/^rgba\(255, ?255, ?255, ?0?\.(8|9)\d*\)$/;const soft=v=>typeof v==="string"&&HALO.test(v)?"rgba(253,230,226,.9)":typeof v!=="string"||v[0]!=="#"?v:(words&&WORDS[v.toLowerCase()])||SOFT[v.toLowerCase()]||v;
const FACE='Figtree, Inter, system-ui, sans-serif';
/* teach a canvas the soft colours and the rounder lettering */
function gentle(x){const G=CanvasRenderingContext2D.prototype,own=(k,f)=>{const d=Object.getOwnPropertyDescriptor(G,k);Object.defineProperty(x,k,{configurable:true,get(){return d.get.call(this);},set(v){d.set.call(this,f(v));}});};own("fillStyle",soft);own("strokeStyle",soft);own("font",f=>{f=f.replace(/Inter.*$/,FACE);return /^[\d.]+px/.test(f)?"600 "+f:f.replace(/^(600|bold)/,"700").replace(/^500/,"600");});own("lineWidth",v=>v<1.3||v>=8?v:Math.min(8,v*1.45));
  ["fillText","strokeText"].forEach(k=>{x[k]=function(...a){return G[k].apply(this,a);};});return x;}
/* flat colour, like the scenes */
const tint=(c,k)=>{c=soft(c);if(c[0]!=="#")return c;if(c.length===4)c="#"+[...c.slice(1)].map(q=>q+q).join("");const n=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));return"#"+n.map(v=>Math.round(k>0?v+(255-v)*k:v*(1+k)).toString(16).padStart(2,"0")).join("");};
function softBall(x,a,b,r,c){return soft(c);}
const FONT="14px Inter, system-ui, sans-serif";

function canvas(el,h=320){
  const c=document.createElement("canvas"); el.appendChild(c);
  const ctx=gentle(c.getContext("2d")); const o={c,ctx,H:h,W:600};
  let h0=h; const fit=k=>{const w=c.clientWidth||600, d=window.devicePixelRatio||1; c.width=w*d; c.height=k*d; c.style.height=k+"px"; ctx.setTransform(d,0,0,d,0,0); ctx.lineJoin=ctx.lineCap="round"; o.W=w; o.redraw&&o.redraw();}, size=()=>fit(h);
  size(); new ResizeObserver(()=>{const full=c.closest(".sim-full"),nh=full?Math.max(h,Math.round(innerHeight*.58)):h; if(nh!==o.H||(c.clientWidth||600)!==o.W){h0=h;o.H=nh;fit(nh);}}).observe(c);
  o.vis=true; new IntersectionObserver(e=>{o.vis=e[e.length-1].isIntersecting;}).observe(c);
  return o;
}
function controls(el,defs,onChange){
  const box=document.createElement("div"); box.className="controls"; el.appendChild(box);
  const v={};
  defs.forEach(d=>{
    const lab=document.createElement("label"); lab.dataset.cid=d.id;
    if(d.options){
      lab.innerHTML=`${d.label}<select>${d.options.map(o=>`<option value="${o[0]}">${o[1]}</option>`).join("")}</select>`;
      const s=lab.querySelector("select"); s.value=d.value; v[d.id]=d.value;
      s.onchange=()=>{v[d.id]=s.value; onChange&&onChange(d.id);};
    }else{
      lab.innerHTML=`<span>${d.label}: <b></b></span><input type="range" min="${d.min}" max="${d.max}" step="${d.step||1}" value="${d.value}">`;
      const i=lab.querySelector("input"), b=lab.querySelector("b");
      const show=()=>{v[d.id]=parseFloat(i.value); b.textContent=(d.fmt?d.fmt(v[d.id]):v[d.id])+(d.unit||"");};
      i.oninput=()=>{show(); onChange&&onChange(d.id);}; show();
      v["_set_"+d.id]=x=>{i.value=x;show();};
      const go=document.createElement("button"); go.type="button"; go.className="sweep"; go.textContent="▶"; go.title="Watch it change"; go.setAttribute("aria-label","Play "+d.label); lab.classList.add("has-sweep"); lab.appendChild(go);
      let run=0; const stop=()=>{run=0;go.textContent="▶";go.classList.remove("on");};
      go.onclick=e=>{e.preventDefault(); if(run)return stop(); box.querySelectorAll(".sweep.on").forEach(x=>x.click());
        const lo=+d.min, hi=+d.max, st=+(d.step||1), back=+i.value; let x=back, dir=x>=hi?-1:1, turns=0, last=performance.now(); const id=run=Math.random(); go.textContent="❚❚"; go.classList.add("on");
        const T=Math.max(3.5,Math.min(7,(hi-lo)/st*.35));
        const f=t=>{if(run!==id||!i.isConnected)return; x+=dir*(hi-lo)*Math.min(.05,(t-last)/1000)/T; last=t; if(x>=hi){x=hi;dir=-1;turns++;} if(x<=lo){x=lo;dir=1;turns++;} if(turns>=2&&(dir>0?x>=back:x<=back)){i.value=back;show();onChange&&onChange(d.id);return stop();}
          const q=lo+Math.round((x-lo)/st)*st; if(Math.abs(q-i.value)>1e-9){i.value=q;show();onChange&&onChange(d.id);} requestAnimationFrame(f);}; requestAnimationFrame(f);};
      i.addEventListener("pointerdown",stop);
    }
    box.appendChild(lab);
  });
  return v;
}
function readout(el){const r=document.createElement("div"); r.className="readout"; el.appendChild(r); return r;}
function buttons(el,list){const r=document.createElement("div"); r.className="row"; list.forEach(([t,f,cls])=>{const b=document.createElement("button"); b.className="btn "+(cls||"ghost"); b.textContent=t; b.onclick=()=>f(b); r.appendChild(b);}); el.appendChild(r); return r;}
function loop(o,fn){let last=performance.now(),alive=true;
  const step=t=>{ if(!o.c.isConnected){alive=false;return;} const dt=Math.max(0,Math.min(0.05,(t-last)/1000)); last=t; if(o.vis!==false) fn(dt); requestAnimationFrame(step);};
  requestAnimationFrame(step); return ()=>alive;}
function plot(o,xmin,xmax,ymin,ymax,pad=34){
  const W=o.W,H=o.H;
  const P={xmin,xmax,ymin,ymax,
    X:x=>pad+(x-xmin)/(xmax-xmin)*(W-pad-12),
    Y:y=>H-pad+(-(y-ymin)/(ymax-ymin))*(H-pad-12)};
  P.axes=(xl="x",yl="y",step)=>{
    const ctx=o.ctx; ctx.save(); ctx.font=FONT;
    const sx=step&&step[0]||nice(xmax-xmin), sy=step&&step[1]||nice(ymax-ymin);
    ctx.strokeStyle=C.grid; ctx.lineWidth=1; ctx.fillStyle=C.muted;
    for(let x=Math.ceil(xmin/sx)*sx;x<=xmax+1e-9;x+=sx){ctx.beginPath();ctx.moveTo(P.X(x),P.Y(ymin));ctx.lineTo(P.X(x),P.Y(ymax));ctx.stroke(); ctx.textAlign="center"; ctx.fillText(+x.toFixed(2),P.X(x),H-pad+16);}
    for(let y=Math.ceil(ymin/sy)*sy;y<=ymax+1e-9;y+=sy){ctx.beginPath();ctx.moveTo(P.X(xmin),P.Y(y));ctx.lineTo(P.X(xmax),P.Y(y));ctx.stroke(); ctx.textAlign="right"; ctx.fillText(+y.toFixed(2),pad-5,P.Y(y)+4);}
    ctx.strokeStyle=C.ink; ctx.lineWidth=2.1;
    const ax=Math.min(Math.max(0,xmin),xmax), ay=Math.min(Math.max(0,ymin),ymax);
    ctx.beginPath();ctx.moveTo(P.X(xmin),P.Y(ay));ctx.lineTo(P.X(xmax),P.Y(ay));ctx.moveTo(P.X(ax),P.Y(ymin));ctx.lineTo(P.X(ax),P.Y(ymax));ctx.stroke();
    ctx.fillStyle=C.g; ctx.textAlign="right"; text(ctx,xl,P.X(xmax),P.Y(ay)-9,C.ink,"right","600 13px Inter, sans-serif"); text(ctx,yl,P.X(ax)+9,P.Y(ymax)+13,C.ink,"left","600 13px Inter, sans-serif");
    ctx.restore();};
  P.fn=(f,col=C.coral,w=3,a=xmin,b=xmax)=>{const ctx=o.ctx; ctx.save(); ctx.strokeStyle=col; ctx.lineWidth=w; ctx.beginPath(); let pen=false;
    for(let i=0;i<=400;i++){const x=a+(b-a)*i/400, y=f(x); if(!isFinite(y)||y>ymax+(ymax-ymin)||y<ymin-(ymax-ymin)){pen=false;continue;} pen?ctx.lineTo(P.X(x),P.Y(y)):ctx.moveTo(P.X(x),P.Y(y)); pen=true;}
    ctx.stroke(); ctx.restore();};
  P.dot=(x,y,col=C.g,r=5,label)=>{const ctx=o.ctx;r*=1.3; ctx.fillStyle=col; ctx.beginPath(); ctx.arc(P.X(x),P.Y(y),r,0,7); ctx.fill(); if(label)text(ctx,label,P.X(x)+9,P.Y(y)-9,C.ink,"left","600 13px Inter, sans-serif");};
  return P;
}
function nice(r){const raw=r/6, p=Math.pow(10,Math.floor(Math.log10(raw))), m=raw/p; return (m<1.5?1:m<3.5?2:m<7.5?5:10)*p;}
const clear=o=>{o.ctx.clearRect(0,0,o.W,o.H);};
const r2=x=>Math.round(x*100)/100, r3=x=>+x.toPrecision(3);
function erf(x){const t=1/(1+0.3275911*Math.abs(x)); const y=1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-0.284496736)*t+0.254829592)*t*Math.exp(-x*x); return x>=0?y:-y;}
const Phi=z=>0.5*(1+erf(z/Math.SQRT2));
function text(ctx,s,x,y,col=C.ink,align="left",font=FONT){ctx.font=font;words=true;ctx.fillStyle=col;words=false;ctx.textAlign=align;
  if(/^#[0-6]|muted/.test(col)||col===C.coralD||col===C.coral||col===C.blue||col===C.purple){ctx.save();ctx.strokeStyle="rgba(255,255,255,.82)";ctx.lineWidth=4;ctx.lineJoin="round";ctx.strokeText(s,x,y);ctx.restore();}
  ctx.fillText(s,x,y);}
function arrow(ctx,x1,y1,x2,y2,col){ctx.strokeStyle=col;ctx.fillStyle=col;ctx.lineWidth=2.6;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();const a=Math.atan2(y2-y1,x2-x1);ctx.beginPath();ctx.moveTo(x2,y2);ctx.lineTo(x2-9*Math.cos(a-.4),y2-9*Math.sin(a-.4));ctx.lineTo(x2-9*Math.cos(a+.4),y2-9*Math.sin(a+.4));ctx.fill();}

const A={};

/* ---------------- MATHS ---------------- */
A.quadratic={title:"Quadratic explorer: y = ax² + bx + c",help:"Change a, b and c to see how the roots, turning point and discriminant change.",
init(el){const o=canvas(el,340);const v=controls(el,[{id:"a",label:"a",min:-3,max:3,step:.1,value:1},{id:"b",label:"b",min:-10,max:10,step:.5,value:-2},{id:"c",label:"c",min:-10,max:10,step:.5,value:-3}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const {a,b,c}=v;const P=plot(o,-8,8,-12,12);P.axes();const f=x=>a*x*x+b*x+c;P.fn(f);
 const D=b*b-4*a*c;let txt=`Discriminant b² − 4ac = ${r2(D)} → `;
 if(Math.abs(a)<1e-9){txt="a = 0: this is a straight line, not a quadratic.";}
 else{const h=-b/(2*a),k=f(h);P.dot(h,k,C.g,5,`TP (${r2(h)}, ${r2(k)})`);P.dot(0,c,C.blue,4,`(0, ${r2(c)})`);
  if(D>0){const x1=(-b-Math.sqrt(D))/(2*a),x2=(-b+Math.sqrt(D))/(2*a);P.dot(x1,0,C.coralD,5);P.dot(x2,0,C.coralD,5);txt+=`two roots: x = ${r2(Math.min(x1,x2))} and x = ${r2(Math.max(x1,x2))}`;}
  else if(Math.abs(D)<1e-9){P.dot(h,0,C.coralD,5);txt+=`one repeated root: x = ${r2(h)}`;}else txt+="no real roots (doesn't cross the x-axis)";
  txt+=`\nCompleted square: y = ${r2(a)}(x ${h<=0?"+":"−"} ${r2(Math.abs(h))})² ${k>=0?"+":"−"} ${r2(Math.abs(k))}`;}
 r.innerText=txt;};o.redraw();}};

A.straightline={title:"Straight line: y = mx + c",help:"Change the gradient and intercept. The triangle shows 'rise over run'. Tick perpendicular to see the line at right angles.",
init(el){const o=canvas(el,320);const v=controls(el,[{id:"m",label:"Gradient m",min:-4,max:4,step:.25,value:2},{id:"c",label:"Intercept c",min:-6,max:6,step:.5,value:1},{id:"p",label:"Show",options:[["none","Just the line"],["par","+ parallel line"],["perp","+ perpendicular line"]],value:"none"}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const P=plot(o,-8,8,-8,8);P.axes();const {m,c}=v;P.fn(x=>m*x+c);P.dot(0,c,C.blue,5,`c = ${c}`);
 const ctx=o.ctx;ctx.setLineDash([5,4]);ctx.strokeStyle=C.g;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(P.X(1),P.Y(m+c));ctx.lineTo(P.X(2),P.Y(m+c));ctx.lineTo(P.X(2),P.Y(2*m+c));ctx.stroke();ctx.setLineDash([]);
 text(ctx,"run 1",P.X(1.5),P.Y(m+c)+(m>=0?16:-8),C.g,"center");text(ctx,`rise ${m}`,P.X(2)+6,P.Y(1.5*m+c),C.g);
 let t=`y = ${m}x ${c>=0?"+":"−"} ${Math.abs(c)}`;
 if(v.p==="par"){P.fn(x=>m*x+c-3,C.blue,2);t+=`\nParallel: y = ${m}x ${c-3>=0?"+":"−"} ${Math.abs(c-3)} (same gradient)`;}
 if(v.p==="perp"){if(m===0){t+="\nPerpendicular to a horizontal line is vertical (x = constant).";}else{const mp=-1/m;P.fn(x=>mp*x+c,C.purple,2);t+=`\nPerpendicular gradient = −1 ÷ ${m} = ${r3(mp)}  (product = −1)`;}}
 r.innerText=t;};o.redraw();}};

A.pythag={title:"Pythagoras: squares on the sides",help:"The two smaller squares always have the same total area as the big square.",
init(el){const o=canvas(el,360);const v=controls(el,[{id:"a",label:"Side a",min:1,max:8,step:.5,value:3},{id:"b",label:"Side b",min:1,max:8,step:.5,value:4}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const ctx=o.ctx;const {a,b}=v;const c=Math.hypot(a,b);const s=Math.min((o.W-60)/(2*a+b),(o.H-28)/(a+2*b));
 const ox=o.W/2-b*s/2, oy=o.H/2+a*s/2;
 const P0=[ox,oy],P1=[ox+b*s,oy],P2=[ox,oy-a*s];
 const sq=(p,q,col,lab)=>{const dx=q[0]-p[0],dy=q[1]-p[1];ctx.fillStyle=col;ctx.globalAlpha=.25;ctx.beginPath();ctx.moveTo(...p);ctx.lineTo(...q);ctx.lineTo(q[0]+dy,q[1]-dx);ctx.lineTo(p[0]+dy,p[1]-dx);ctx.fill();ctx.globalAlpha=1;ctx.strokeStyle=col;ctx.lineWidth=2;ctx.stroke();text(ctx,lab,(p[0]+q[0]+dy)/2,(p[1]+q[1]-dx)/2+4,C.ink,"center","600 14px Inter");};
 sq(P1,P0,C.blue,`b² = ${r2(b*b)}`);sq(P0,P2,C.g2,`a² = ${r2(a*a)}`);sq(P2,P1,C.coral,`c² = ${r2(c*c)}`);
 ctx.fillStyle="#fff";ctx.strokeStyle=C.g;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(...P0);ctx.lineTo(...P1);ctx.lineTo(...P2);ctx.closePath();ctx.fill();ctx.stroke();
 ctx.lineWidth=1.5;ctx.strokeRect(ox,oy-12,12,12);
 r.innerText=`a² + b² = ${r2(a*a)} + ${r2(b*b)} = ${r2(a*a+b*b)} = c²\nc = √${r2(a*a+b*b)} = ${r3(c)}`;};o.redraw();}};

A.trigcircle={title:"Unit circle & trig graphs",help:"As the angle turns, the height of the point is sin θ and the across distance is cos θ. Press play to trace the sine wave.",
init(el){const o=canvas(el,320);let play=false;const v=controls(el,[{id:"t",label:"Angle θ",min:0,max:360,step:1,value:30,unit:"°"}],()=>o.redraw());const r=readout(el);
buttons(el,[["▶ Play / pause",b=>{play=!play;}]]);
o.redraw=()=>{clear(o);const ctx=o.ctx;const R=Math.min(110,o.H/2-30),cx=R+30,cy=o.H/2;const th=v.t*Math.PI/180;
 ctx.strokeStyle=C.grid;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(cx-R-15,cy);ctx.lineTo(cx+R+15,cy);ctx.moveTo(cx,cy-R-15);ctx.lineTo(cx,cy+R+15);ctx.stroke();
 ctx.strokeStyle=C.g;ctx.lineWidth=2;ctx.beginPath();ctx.arc(cx,cy,R,0,7);ctx.stroke();
 const px=cx+R*Math.cos(th),py=cy-R*Math.sin(th);
 ctx.strokeStyle=C.ink;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(px,py);ctx.stroke();
 ctx.strokeStyle=C.coral;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(px,cy);ctx.lineTo(px,py);ctx.stroke();
 ctx.strokeStyle=C.blue;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(px,cy);ctx.stroke();
 ctx.strokeStyle=C.g2;ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(cx,cy,22,0,-th,true);ctx.stroke();
 ctx.fillStyle=C.coralD;ctx.beginPath();ctx.arc(px,py,6,0,7);ctx.fill();
 const gx=cx+R+40,gw=o.W-gx-15;
 ctx.strokeStyle=C.grid;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(gx,cy);ctx.lineTo(gx+gw,cy);ctx.stroke();
 [90,180,270,360].forEach(d=>text(ctx,d+"°",gx+gw*d/360,cy+16,C.muted,"center"));
 const wave=(f,col)=>{ctx.strokeStyle=col;ctx.lineWidth=2;ctx.beginPath();for(let d=0;d<=360;d+=2){const y=cy-R*f(d*Math.PI/180);d?ctx.lineTo(gx+gw*d/360,y):ctx.moveTo(gx,y);}ctx.stroke();};
 ctx.globalAlpha=.25;wave(Math.sin,C.coral);wave(Math.cos,C.blue);ctx.globalAlpha=1;
 ctx.strokeStyle=C.coral;ctx.lineWidth=3;ctx.beginPath();for(let d=0;d<=v.t;d+=1){const y=cy-R*Math.sin(d*Math.PI/180);d?ctx.lineTo(gx+gw*d/360,y):ctx.moveTo(gx,y);}ctx.stroke();
 ctx.setLineDash([4,4]);ctx.strokeStyle=C.coral;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(gx+gw*v.t/360,py);ctx.stroke();ctx.setLineDash([]);
 text(ctx,"sin (red)  cos (blue)",gx,20,C.muted);
 const tn=Math.abs(Math.cos(th))<1e-6?"undefined":r3(Math.tan(th));
 r.innerText=`θ = ${v.t}° = ${r3(th)} rad\nsin θ = ${r3(Math.sin(th))}   cos θ = ${r3(Math.cos(th))}   tan θ = ${tn}`;};
loop(o,dt=>{if(play){v._set_t((v.t+60*dt)%360);o.redraw();}});o.redraw();}};

A.circletheorem={title:"Circle theorem: angle at the centre",help:"Drag points A, B and C round the circle. The angle at the centre is always twice the angle at the circumference.",
init(el){const o=canvas(el,340);const r=readout(el);const pts={A:200,B:330,C:90};let drag=null;
const geo=()=>{const R=Math.min(130,o.H/2-25);return{R,cx:o.W/2,cy:o.H/2};};
const pos=(d)=>{const {R,cx,cy}=geo();const t=d*Math.PI/180;return[cx+R*Math.cos(t),cy-R*Math.sin(t)];};
const ang=(p,q,s)=>{const a1=Math.atan2(p[1]-q[1],p[0]-q[0]),a2=Math.atan2(s[1]-q[1],s[0]-q[0]);let d=Math.abs(a1-a2)*180/Math.PI;return d>180?360-d:d;};
o.redraw=()=>{clear(o);const ctx=o.ctx;const {R,cx,cy}=geo();ctx.strokeStyle=C.g;ctx.lineWidth=2;ctx.beginPath();ctx.arc(cx,cy,R,0,7);ctx.stroke();
 const a=pos(pts.A),b=pos(pts.B),c=pos(pts.C),O=[cx,cy];
 ctx.strokeStyle=C.blue;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...O);ctx.lineTo(...b);ctx.stroke();
 ctx.strokeStyle=C.coral;ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...c);ctx.lineTo(...b);ctx.stroke();
 const sameSide=((pts.C-pts.A+360)%360)>((pts.B-pts.A+360)%360);
 const cen=ang(a,O,b), circ=ang(a,c,b);const reflex=!sameSide;
 [[a,"A"],[b,"B"],[c,"C"]].forEach(([p,l])=>{ctx.fillStyle=l==="C"?C.coralD:C.g;ctx.beginPath();ctx.arc(p[0],p[1],8,0,7);ctx.fill();text(ctx,l,p[0]+(p[0]-cx)*0.12,p[1]+(p[1]-cy)*0.12+4,C.ink,"center","700 14px Inter");});
 ctx.fillStyle=C.g;ctx.beginPath();ctx.arc(cx,cy,4,0,7);ctx.fill();text(ctx,"O",cx+8,cy+16);
 const centreShown=reflex?360-cen:cen;
 r.innerText=`Angle AOB (centre) = ${centreShown.toFixed(1)}°${reflex?" (reflex, C is on the minor arc)":""}\nAngle ACB (circumference) = ${circ.toFixed(1)}°\nCentre ÷ circumference = ${(centreShown/circ).toFixed(2)}`;};
const hit=e=>{const b=o.c.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top];};
o.c.addEventListener("pointerdown",e=>{const p=hit(e);for(const k of["A","B","C"]){const q=pos(pts[k]);if(Math.hypot(p[0]-q[0],p[1]-q[1])<18){drag=k;o.c.setPointerCapture(e.pointerId);}}});
o.c.addEventListener("pointermove",e=>{if(!drag)return;const {cx,cy}=geo();const p=hit(e);pts[drag]=(Math.atan2(cy-p[1],p[0]-cx)*180/Math.PI+360)%360;o.redraw();});
o.c.addEventListener("pointerup",()=>drag=null);o.redraw();}};

const FUNCS={sq:{l:"y = x²",f:x=>x*x,d:x=>2*x,F:x=>x**3/3,dl:"2x"},cub:{l:"y = x³ − 3x",f:x=>x**3-3*x,d:x=>3*x*x-3,F:x=>x**4/4-1.5*x*x,dl:"3x² − 3"},sin:{l:"y = sin x",f:Math.sin,d:Math.cos,F:x=>-Math.cos(x),dl:"cos x"},exp:{l:"y = eˣ",f:Math.exp,d:Math.exp,F:Math.exp,dl:"eˣ"},
 ln:{l:"y = ln x",f:Math.log,d:x=>1/x,dl:"1/x"},
 x2ex:{l:"y = x²eˣ (product rule)",f:x=>x*x*Math.exp(x),d:x=>(2*x+x*x)*Math.exp(x),dl:"2xeˣ + x²eˣ"},
 sinx2:{l:"y = sin(x²) (chain rule)",f:x=>Math.sin(x*x),d:x=>2*x*Math.cos(x*x),dl:"2x cos(x²)"},
 quot:{l:"y = x/(x²+1) (quotient rule)",f:x=>x/(x*x+1),d:x=>(1-x*x)/((x*x+1)**2),dl:"(1 − x²)/(x²+1)²"}};
A.tangent={title:"Gradient of a curve (tangents)",help:"Slide x along the curve. The tangent's gradient is the rate of change at that point; tick 'trace' to draw the gradient function.",
init(el){const o=canvas(el,340);const v=controls(el,[{id:"fn",label:"Curve",options:Object.entries(FUNCS).map(([k,x])=>[k,x.l]),value:"sq"},{id:"x",label:"x",min:-3,max:3,step:.05,value:1},{id:"tr",label:"Gradient function",options:[["0","Hide"],["1","Show"]],value:"0"}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const F=FUNCS[v.fn];const P=plot(o,-3.5,3.5,-5,9);P.axes();P.fn(F.f);if(v.tr==="1")P.fn(F.d,C.purple,2);
 const x=v.x,y=F.f(x),m=F.d(x);P.fn(t=>y+m*(t-x),C.g,2,x-2,x+2);P.dot(x,y,C.coralD,6);
 r.innerText=`At x = ${r2(x)}: y = ${r3(y)}\nGradient of tangent dy/dx = ${F.dl} = ${r3(m)}\nTangent: y = ${r3(m)}x ${y-m*x>=0?"+":"−"} ${r3(Math.abs(y-m*x))}${Math.abs(m)<0.03?"\n→ stationary point (gradient 0)":""}`;};o.redraw();}};

A.areaunder={title:"Area under a curve: strips vs exact",help:"More strips → a better estimate. Compare rectangles, the trapezium rule and the exact integral.",
init(el){const o=canvas(el,330);const v=controls(el,[{id:"fn",label:"Curve",options:[["sq","y = x²"],["sin","y = sin x"],["exp","y = eˣ"]],value:"sq"},{id:"a",label:"From a",min:-2,max:2,step:.1,value:0},{id:"b",label:"To b",min:0,max:3,step:.1,value:2},{id:"n",label:"Strips n",min:1,max:40,step:1,value:4},{id:"m",label:"Method",options:[["trap","Trapezium rule"],["left","Left rectangles"]],value:"trap"}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const F=FUNCS[v.fn];let {a,b,n}=v;if(b<=a)b=a+0.1;const P=plot(o,-2.5,3.5,-1.5,10);const ctx=o.ctx;const h=(b-a)/n;let est=0;
 for(let i=0;i<n;i++){const x0=a+i*h,x1=x0+h,y0=F.f(x0),y1=F.f(x1);ctx.fillStyle="rgba(255,111,89,.25)";ctx.strokeStyle=C.coral;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(P.X(x0),P.Y(0));ctx.lineTo(P.X(x0),P.Y(y0));ctx.lineTo(P.X(x1),P.Y(v.m==="trap"?y1:y0));ctx.lineTo(P.X(x1),P.Y(0));ctx.closePath();ctx.fill();ctx.stroke();est+=v.m==="trap"?h*(y0+y1)/2:h*y0;}
 P.axes();P.fn(F.f,C.g,2.5);const ex=F.F(b)-F.F(a);
 r.innerText=`Estimate with ${n} strips (width ${r3(h)}): ${r3(est)}\nExact ∫ from ${r2(a)} to ${r2(b)} = ${r3(ex)}\nError: ${r3(est-ex)} (${r3(100*Math.abs(est-ex)/Math.abs(ex||1))}%)`;};o.redraw();}};

A.normal={title:"Normal distribution",help:"Set the mean and standard deviation, then shade between two values to find the probability.",
init(el){const o=canvas(el,300);const v=controls(el,[{id:"mu",label:"Mean μ",min:0,max:100,step:1,value:50},{id:"s",label:"SD σ",min:1,max:20,step:.5,value:10},{id:"lo",label:"Lower value",min:0,max:100,step:1,value:40},{id:"hi",label:"Upper value",min:0,max:100,step:1,value:60}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const {mu,s}=v;const lo=Math.min(v.lo,v.hi),hi=Math.max(v.lo,v.hi);const pdf=x=>Math.exp(-((x-mu)**2)/(2*s*s))/(s*Math.sqrt(2*Math.PI));const top=pdf(mu)*1.15;const P=plot(o,0,100,0,top);const ctx=o.ctx;
 ctx.fillStyle="rgba(255,111,89,.35)";ctx.beginPath();ctx.moveTo(P.X(lo),P.Y(0));for(let x=lo;x<=hi;x+=0.25)ctx.lineTo(P.X(x),P.Y(pdf(x)));ctx.lineTo(P.X(hi),P.Y(0));ctx.fill();
 P.axes("x","",[10,top]);P.fn(pdf,C.g,2.5);
 ctx.setLineDash([4,4]);ctx.strokeStyle=C.muted;[-2,-1,0,1,2].forEach(k=>{ctx.beginPath();ctx.moveTo(P.X(mu+k*s),P.Y(0));ctx.lineTo(P.X(mu+k*s),P.Y(pdf(mu+k*s)));ctx.stroke();});ctx.setLineDash([]);
 const p=Phi((hi-mu)/s)-Phi((lo-mu)/s);
 r.innerText=`P(${lo} < X < ${hi}) = ${p.toFixed(4)}\nz-values: ${r3((lo-mu)/s)} to ${r3((hi-mu)/s)}   (dashed lines at μ ± σ, μ ± 2σ)`;};o.redraw();}};

/* ---------------- PHYSICS / MECHANICS ---------------- */
A.projectile={title:"Projectile motion",help:"Choose a launch speed and angle, then fire. Horizontal velocity stays constant; vertical velocity changes because of gravity.",
init(el){const o=canvas(el,320);const v=controls(el,[{id:"u",label:"Launch speed",min:5,max:30,step:1,value:20,unit:" m/s"},{id:"th",label:"Angle",min:5,max:85,step:1,value:45,unit:"°"},{id:"g",label:"g",min:1.6,max:20,step:.1,value:9.8,unit:" m/s²"}],()=>{t=0;run=false;o.redraw();});const r=readout(el);
let t=0,run=false,trails=[];buttons(el,[["Launch",()=>{t=0;run=true;}, "coral"],["Clear trails",()=>{trails=[];o.redraw();}]]);
const calc=()=>{const th=v.th*Math.PI/180,ux=v.u*Math.cos(th),uy=v.u*Math.sin(th);const T=2*uy/v.g;return{ux,uy,T,R:ux*T,Hm:uy*uy/(2*v.g)};};
o.redraw=()=>{clear(o);const k=calc();const xm=Math.max(95,k.R*1.08),ym=Math.max(48,k.Hm*1.15);const P=plot(o,0,xm,0,ym,34);P.axes("x / m","y / m");
 const ctx=o.ctx;trails.forEach(tr=>{ctx.strokeStyle=C.g3;ctx.lineWidth=1.5;ctx.beginPath();tr.forEach((p,i)=>i?ctx.lineTo(P.X(p[0]),P.Y(p[1])):ctx.moveTo(P.X(p[0]),P.Y(p[1])));ctx.stroke();});
 const tt=Math.min(t,k.T);ctx.strokeStyle=C.coral;ctx.lineWidth=2.5;ctx.beginPath();for(let s=0;s<=tt;s+=k.T/200){const x=k.ux*s,y=k.uy*s-.5*v.g*s*s;s?ctx.lineTo(P.X(x),P.Y(y)):ctx.moveTo(P.X(0),P.Y(0));}ctx.stroke();
 const x=k.ux*tt,y=Math.max(0,k.uy*tt-.5*v.g*tt*tt),vy=k.uy-v.g*tt;P.dot(x,y,C.g,7);
 arrow(ctx,P.X(x),P.Y(y),P.X(x)+k.ux*2,P.Y(y),C.blue);if(Math.abs(vy)>0.5)arrow(ctx,P.X(x),P.Y(y),P.X(x),P.Y(y)-vy*2,C.purple);
 r.innerText=`t = ${tt.toFixed(2)} s   vₓ = ${r3(k.ux)} m/s (constant)   v_y = ${r3(vy)} m/s\nTime of flight ${r3(k.T)} s · Range ${r3(k.R)} m · Max height ${r3(k.Hm)} m`;};
loop(o,dt=>{if(run){t+=dt;const k=calc();if(t>=k.T){run=false;const tr=[];for(let s=0;s<=k.T;s+=k.T/100)tr.push([k.ux*s,k.uy*s-.5*v.g*s*s]);trails.push(tr);}o.redraw();}});o.redraw();}};

A.wave={title:"Waves: v = fλ",help:"Change amplitude, frequency and wavelength. Watch one particle (red): it only moves up and down (or back and forth), it doesn't travel with the wave.",
init(el){const o=canvas(el,280);const v=controls(el,[{id:"type",label:"Wave type",options:[["t","Transverse"],["l","Longitudinal"]],value:"t"},{id:"A",label:"Amplitude",min:5,max:70,step:1,value:40,unit:" px"},{id:"f",label:"Frequency",min:.2,max:3,step:.1,value:1,unit:" Hz"},{id:"lam",label:"Wavelength",min:60,max:400,step:10,value:200,unit:" px"}]);const r=readout(el);let t=0;
o.redraw=()=>{clear(o);const ctx=o.ctx;const {A:Am,f,lam}=v;const k=2*Math.PI/lam,w=2*Math.PI*f;const cy=o.H/2;
 ctx.strokeStyle=C.grid;ctx.beginPath();ctx.moveTo(0,cy);ctx.lineTo(o.W,cy);ctx.stroke();
 if(v.type==="t"){ctx.strokeStyle=C.g;ctx.lineWidth=2.5;ctx.beginPath();for(let x=0;x<=o.W;x+=3){const y=cy-Am*Math.sin(k*x-w*t);x?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.stroke();
  for(let x=10;x<o.W;x+=20){const y=cy-Am*Math.sin(k*x-w*t);ctx.fillStyle=Math.abs(x-o.W/2)<10?C.coralD:C.g2;ctx.beginPath();ctx.arc(x,y,Math.abs(x-o.W/2)<10?7:3.5,0,7);ctx.fill();}
  ctx.strokeStyle=C.blue;ctx.lineWidth=1.5;arrow(ctx,40,cy,40,cy-Am,C.blue);text(ctx,"A",46,cy-Am/2);
 }else{for(let x0=6;x0<o.W;x0+=9){const x=x0+Am*0.4*Math.sin(k*x0-w*t);const hit=Math.abs(x0-o.W/2)<5;ctx.strokeStyle=hit?C.coralD:C.g2;ctx.lineWidth=hit?4:2;ctx.beginPath();ctx.moveTo(x,cy-70);ctx.lineTo(x,cy+70);ctx.stroke();}
  text(ctx,"compressions (lines close) and rarefactions (lines spread)",10,20,C.muted);}
 const x0=20;ctx.strokeStyle=C.coral;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(x0,o.H-20);ctx.lineTo(x0+lam,o.H-20);ctx.stroke();text(ctx,"λ",x0+lam/2,o.H-26,C.coralD,"center","700 14px Inter");
 r.innerText=`Period T = 1/f = ${r3(1/f)} s\nWave speed v = fλ = ${f} × ${lam} = ${r3(f*lam)} px/s`;};
loop(o,dt=>{t+=dt;o.redraw();});}};

A.decay={title:"Radioactive decay & half-life",help:"Each nucleus has the same chance of decaying each second. You can't predict which one goes next, but the number left halves every half-life.",
init(el){const o=canvas(el,340);const v=controls(el,[{id:"n",label:"Starting nuclei",min:100,max:900,step:100,value:400},{id:"h",label:"Half-life",min:1,max:10,step:.5,value:3,unit:" s"}],()=>reset());const r=readout(el);
let nuc=[],t=0,hist=[],run=true;buttons(el,[["⏯ Pause / play",()=>run=!run],["↺ Reset",()=>reset(),"coral"]]);
function reset(){nuc=Array.from({length:v.n},()=>({d:false,flash:0}));t=0;hist=[[0,v.n]];}
o.redraw=()=>{clear(o);const ctx=o.ctx;const gw=Math.min(o.W*0.45,300);const cols=Math.ceil(Math.sqrt(v.n*gw/(o.H-40)));const cell=gw/cols;
 nuc.forEach((p,i)=>{const x=10+(i%cols)*cell+cell/2,y=20+Math.floor(i/cols)*cell+cell/2;ctx.fillStyle=p.d?(p.flash>0?"#ffd166":C.grid):C.coral;ctx.beginPath();ctx.arc(x,y,Math.max(1.5,cell*0.38),0,7);ctx.fill();});
 const left=nuc.filter(p=>!p.d).length;
 const sub={c:o.c,ctx,W:o.W,H:o.H};ctx.save();ctx.translate(gw+20,0);sub.W=o.W-gw-20;const P2=plot(sub,0,Math.max(4*v.h,t+1),0,v.n,36);
 P2.axes("t / s","N");P2.fn(x=>v.n*Math.pow(.5,x/v.h),C.g3,1.5,0,P2.xmax);
 ctx.strokeStyle=C.coral;ctx.lineWidth=2.5;ctx.beginPath();hist.forEach((h,i)=>i?ctx.lineTo(P2.X(h[0]),P2.Y(h[1])):ctx.moveTo(P2.X(h[0]),P2.Y(h[1])));ctx.stroke();
 ctx.setLineDash([4,4]);ctx.strokeStyle=C.blue;for(let k=1;k<=3;k++){const yy=v.n/2**k;ctx.beginPath();ctx.moveTo(P2.X(0),P2.Y(yy));ctx.lineTo(P2.X(k*v.h),P2.Y(yy));ctx.lineTo(P2.X(k*v.h),P2.Y(0));ctx.stroke();}ctx.setLineDash([]);ctx.restore();
 r.innerText=`t = ${t.toFixed(1)} s   Undecayed: ${left} / ${v.n}   (${(t/v.h).toFixed(2)} half-lives)\nPrediction: N = N₀ × (½)^(t / t½) = ${Math.round(v.n*Math.pow(.5,t/v.h))}. Red line: simulation; pale line: prediction.`;};
loop(o,dt=>{if(!run)return;const lam=Math.LN2/v.h;const p=1-Math.exp(-lam*dt);nuc.forEach(n=>{if(n.flash>0)n.flash-=dt;if(!n.d&&Math.random()<p){n.d=true;n.flash=.4;}});t+=dt;const left=nuc.filter(n=>!n.d).length;if(!hist.length||t-hist[hist.length-1][0]>.1)hist.push([t,left]);if(left===0)run=false;o.redraw();});reset();}};

A.ivchar={title:"I–V characteristics",help:"Pick a component and drag the potential difference. The graph shows its I–V curve; resistance R = V ÷ I.",
init(el){const o=canvas(el,320);const v=controls(el,[{id:"c",label:"Component",options:[["r","Fixed resistor (10 Ω)"],["l","Filament lamp"],["d","Diode"]],value:"r"},{id:"V",label:"Potential difference",min:-6,max:6,step:.1,value:3,unit:" V"}],()=>o.redraw());const r=readout(el);
const I={r:V=>V/10,l:V=>Math.sign(V)*0.35*Math.pow(Math.abs(V)/6,0.55),d:V=>V<0?0:0.000001*(Math.exp(V/0.06/ (V>0.9?1:1))-1)};
const Id=V=>V<=0?0:Math.min(0.6,0.002*(Math.exp(Math.max(0,V-0.3)*9)-1));
o.redraw=()=>{clear(o);const f=v.c==="d"?Id:I[v.c];const P=plot(o,-6,6,-0.65,0.65);P.axes("V / volts","I / amps",[1,0.2]);P.fn(f);const i=f(v.V);P.dot(v.V,i,C.g,6);
 const R=Math.abs(i)<1e-6?"very large (≈ no current)":r3(v.V/i)+" Ω";
 const note={r:"Straight line through the origin: current ∝ p.d. (Ohm's law), so resistance is constant.",l:"Curve flattens: as current rises the filament heats up, ions vibrate more, resistance increases.",d:"Current flows only one way, once p.d. is above about 0.6 V. Very high resistance in reverse."}[v.c];
 r.innerText=`V = ${v.V} V, I = ${r3(i)} A, R = V/I = ${R}\n${note}`;};o.redraw();}};

A.pendulum={title:"Simple harmonic motion: pendulum",help:"The period depends on length and g, not on mass or (small) amplitude. Add damping to see the amplitude die away.",
init(el){const o=canvas(el,320);const v=controls(el,[{id:"L",label:"Length",min:.2,max:2,step:.05,value:1,unit:" m"},{id:"a0",label:"Release angle",min:2,max:40,step:1,value:15,unit:"°"},{id:"g",label:"g",min:1.6,max:20,step:.1,value:9.8,unit:" m/s²"},{id:"b",label:"Damping",min:0,max:1,step:.05,value:0}],()=>reset());const r=readout(el);
let th,w,t,hist;function reset(){th=v.a0*Math.PI/180;w=0;t=0;hist=[];}
o.redraw=()=>{clear(o);const ctx=o.ctx;const px=o.W*0.25,py=20,len=(o.H-60)*v.L/2;
 ctx.strokeStyle=C.g;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(px-40,py);ctx.lineTo(px+40,py);ctx.stroke();
 const bx=px+len*Math.sin(th),by=py+len*Math.cos(th);ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(bx,by);ctx.stroke();
 ctx.fillStyle=C.coral;ctx.beginPath();ctx.arc(bx,by,14,0,7);ctx.fill();
 const gx=o.W*0.5,gw=o.W*0.48,cy=o.H/2;ctx.strokeStyle=C.grid;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(gx,cy);ctx.lineTo(gx+gw,cy);ctx.stroke();text(ctx,"displacement vs time",gx,20,C.muted);
 ctx.strokeStyle=C.coral;ctx.lineWidth=2;ctx.beginPath();const span=10;hist.forEach((h,i)=>{const x=gx+gw*((h[0]-Math.max(0,t-span))/span),y=cy-h[1]*(o.H/2-30)/(v.a0*Math.PI/180);i?ctx.lineTo(x,y):ctx.moveTo(x,y);});ctx.stroke();
 const T=2*Math.PI*Math.sqrt(v.L/v.g);r.innerText=`T = 2π√(L/g) = ${r3(T)} s   f = ${r3(1/T)} Hz\nt = ${t.toFixed(1)} s   angle = ${r2(th*180/Math.PI)}°`;};
loop(o,dt=>{const n=8;for(let i=0;i<n;i++){const h=dt/n;const a=-(v.g/v.L)*Math.sin(th)-v.b*w;w+=a*h;th+=w*h;}t+=dt;hist.push([t,th]);while(hist.length&&hist[0][0]<t-10)hist.shift();o.redraw();});reset();}};

A.particles={title:"Particle model: states & gas pressure",help:"Heat the box. Solids vibrate in place, liquids slide past each other, gases fly about. In a gas, faster particles hit the walls harder and more often, so pressure rises.",
init(el){const o=canvas(el,320);const v=controls(el,[{id:"T",label:"Temperature",min:0,max:100,step:1,value:20},{id:"n",label:"Number of particles",min:20,max:120,step:5,value:60}],()=>{if(ps.length!==v.n)reset();});const r=readout(el);
let ps=[],hits=0,ht=0,pressure=0;function reset(){ps=[];const cols=Math.ceil(Math.sqrt(v.n*1.6));for(let i=0;i<v.n;i++){ps.push({hx:0,hy:0,x:0,y:0,vx:Math.random()-.5,vy:Math.random()-.5,i});}home();}
function home(){const cols=Math.ceil(Math.sqrt(v.n*1.6)),d=16;ps.forEach((p,i)=>{p.hx=o.W/2-cols*d/2+(i%cols)*d+d/2;p.hy=o.H-14-Math.floor(i/cols)*d;if(!p.x){p.x=p.hx;p.y=p.hy;}});}
const state=()=>v.T<30?"Solid":v.T<60?"Liquid":"Gas";
o.redraw=()=>{clear(o);const ctx=o.ctx;ctx.strokeStyle=C.g;ctx.lineWidth=3;ctx.strokeRect(2,2,o.W-4,o.H-4);ps.forEach(p=>{ctx.fillStyle=C.coral;ctx.beginPath();ctx.arc(p.x,p.y,6,0,7);ctx.fill();ctx.strokeStyle=C.coralD;ctx.lineWidth=1;ctx.stroke();});
 text(ctx,state(),14,26,C.g,"left","700 16px Inter");
 r.innerText=`State: ${state()}   Temperature: ${v.T}\n${state()==="Gas"?`Wall collisions per second (∝ pressure): ${pressure.toFixed(0)}`:state()==="Solid"?"Particles vibrate about fixed positions in a regular pattern.":"Particles touch but move past each other; they take the shape of the bottom of the container."}`;};
loop(o,dt=>{const s=state(),sp=20+v.T*4;ht+=dt;
 ps.forEach(p=>{if(s==="Solid"){const j=1+v.T/6;p.x+=(p.hx-p.x)*.3+(Math.random()-.5)*j;p.y+=(p.hy-p.y)*.3+(Math.random()-.5)*j;}
  else{if(s==="Liquid"){p.vy+=300*dt;}const m=Math.hypot(p.vx,p.vy)||1;const target=s==="Liquid"?sp*0.6:sp*2.2;p.vx=p.vx/m*target;p.vy=p.vy/m*target*(s==="Liquid"?0.8:1);
   p.x+=p.vx*dt;p.y+=p.vy*dt;let hit=false;if(p.x<8){p.x=8;p.vx=Math.abs(p.vx);hit=true;}if(p.x>o.W-8){p.x=o.W-8;p.vx=-Math.abs(p.vx);hit=true;}if(p.y<8){p.y=8;p.vy=Math.abs(p.vy);hit=true;}if(p.y>o.H-8){p.y=o.H-8;p.vy=-Math.abs(p.vy);hit=true;}
   if(s==="Liquid"&&p.y<o.H*0.45){p.vy=Math.abs(p.vy);}if(hit&&s==="Gas")hits+=target/100;
   p.vx+=(Math.random()-.5)*target*0.3;p.vy+=(Math.random()-.5)*target*0.3;}});
 if(s!=="Solid"){for(let i=0;i<ps.length;i++)for(let j=i+1;j<ps.length;j++){const a=ps[i],b=ps[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);if(d<12&&d>0){const push=(12-d)/2,ux=dx/d,uy=dy/d;a.x-=ux*push;a.y-=uy*push;b.x+=ux*push;b.y+=uy*push;}}}
 if(ht>1){pressure=hits/ht;hits=0;ht=0;}o.redraw();});
const ro=()=>{home();};window.addEventListener("resize",ro);reset();}};

/* ---------------- CHEMISTRY ---------------- */
A.collision={title:"Collision theory & rates of reaction",help:"Particles only react if they collide with enough energy (activation energy). Change temperature, concentration and the catalyst, and watch the product count.",
init(el){const o=canvas(el,320);const v=controls(el,[{id:"T",label:"Temperature",min:10,max:100,step:5,value:40,unit:" °C"},{id:"n",label:"Concentration (particles)",min:10,max:60,step:5,value:30},{id:"cat",label:"Catalyst",options:[["0","No catalyst"],["1","Catalyst (lower Ea)"]],value:"0"}],()=>{});const r=readout(el);
let ps=[],made=0,t=0,hist=[],flashes=[];buttons(el,[["↺ Restart reaction",()=>reset(),"coral"]]);
function reset(){ps=[];made=0;t=0;hist=[];const gw=o.W*0.6;for(let k=0;k<2*v.n;k++){const a=Math.random()*7;ps.push({x:10+Math.random()*(gw-20),y:10+Math.random()*(o.H-20),a,s:1,type:k%2});}}
const speed=()=>25+v.T*2.2;
o.redraw=()=>{clear(o);const ctx=o.ctx;const gw=o.W*0.6;ctx.strokeStyle=C.g;ctx.lineWidth=2;ctx.strokeRect(1,1,gw-2,o.H-2);
 ps.forEach(p=>{ctx.fillStyle=p.type===2?"#9aa8a3":p.type===0?C.g2:C.coral;ctx.beginPath();ctx.arc(p.x,p.y,p.type===2?7:5.5,0,7);ctx.fill();});
 flashes.forEach(f=>{ctx.strokeStyle=`rgba(255,200,0,${f.l})`;ctx.lineWidth=3;ctx.beginPath();ctx.arc(f.x,f.y,14*(1.5-f.l),0,7);ctx.stroke();});
 const sub={ctx,W:o.W-gw-10,H:o.H};ctx.save();ctx.translate(gw+10,0);const P=plot(sub,0,Math.max(20,t),0,v.n,30);P.axes("time","product",[5,10]);ctx.strokeStyle=C.coral;ctx.lineWidth=2.5;ctx.beginPath();hist.forEach((h,i)=>i?ctx.lineTo(P.X(h[0]),P.Y(h[1])):ctx.moveTo(P.X(h[0]),P.Y(h[1])));ctx.stroke();ctx.restore();
 text(ctx,"● A  ● B  ● product",10,o.H-10,C.muted);
 r.innerText=`Products formed: ${made}   Time: ${t.toFixed(1)} s   Rate now ≈ ${hist.length>10?r3((hist[hist.length-1][1]-hist[hist.length-11][1])/(hist[hist.length-1][0]-hist[hist.length-11][0])):0} per s\nHigher T → faster particles → more frequent collisions AND a bigger share with energy ≥ Ea.`;};
loop(o,dt=>{t+=dt;const gw=o.W*0.6,sp=speed();const Ea=v.cat==="1"?95:150;
 ps.forEach(p=>{const s=sp*p.s*(p.type===2?0.6:1);p.x+=Math.cos(p.a)*s*dt;p.y+=Math.sin(p.a)*s*dt;if(p.x<6||p.x>gw-6){p.a=Math.PI-p.a;p.x=Math.max(6,Math.min(gw-6,p.x));}if(p.y<6||p.y>o.H-6){p.a=-p.a;p.y=Math.max(6,Math.min(o.H-6,p.y));}if(Math.random()<.02)p.s=0.5+Math.random()*1.0;});
 for(let i=0;i<ps.length;i++){const a=ps[i];if(a.type===2)continue;for(let j=i+1;j<ps.length;j++){const b=ps[j];if(b.type===2||b.type===a.type)continue;if(Math.hypot(a.x-b.x,a.y-b.y)<11){const rel=sp*(a.s+b.s)*(0.6+0.4*Math.random());if(rel>Ea){a.type=2;a.s=1;ps.splice(j,1);made++;flashes.push({x:a.x,y:a.y,l:1});}else{a.a+=Math.PI;b.a+=Math.PI;}break;}}}
 flashes.forEach(f=>f.l-=dt*2);flashes=flashes.filter(f=>f.l>0);
 if(!hist.length||t-hist[hist.length-1][0]>.2)hist.push([t,made]);o.redraw();});reset();}};

const EL=["","H","He","Li","Be","B","C","N","O","F","Ne","Na","Mg","Al","Si","P","S","Cl","Ar","K","Ca"];
const NAMES=["","Hydrogen","Helium","Lithium","Beryllium","Boron","Carbon","Nitrogen","Oxygen","Fluorine","Neon","Sodium","Magnesium","Aluminium","Silicon","Phosphorus","Sulfur","Chlorine","Argon","Potassium","Calcium"];
const MASS=[0,1,4,7,9,11,12,14,16,19,20,23,24,27,28,31,32,35,40,39,40];
A.atom={title:"Atom builder (elements 1–20)",help:"Slide through the first 20 elements. Electrons fill shells 2, 8, 8, 2; the outer shell gives the group.",
init(el){const o=canvas(el,320);const v=controls(el,[{id:"Z",label:"Atomic number",min:1,max:20,step:1,value:11,fmt:z=>`${z} (${EL[z]})`}],()=>{});const r=readout(el);let t=0;
const shells=Z=>{const s=[];let left=Z;[2,8,8,2].forEach(c=>{if(left>0){s.push(Math.min(c,left));left-=c;}});return s;};
o.redraw=()=>{clear(o);const ctx=o.ctx;const Z=v.Z,sh=shells(Z),cx=o.W*0.38,cy=o.H/2;const base=Math.min(34,(o.H/2-20)/(sh.length+0.6));
 ctx.fillStyle=C.coral;ctx.beginPath();ctx.arc(cx,cy,base*0.8,0,7);ctx.fill();text(ctx,`${Z}p`,cx,cy-1,"#fff","center","700 12px Inter");text(ctx,`${MASS[Z]-Z}n`,cx,cy+13,"#fff","center","600 11px Inter");
 sh.forEach((n,k)=>{const R=base*(k+1.6);ctx.strokeStyle=C.g3;ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(cx,cy,R,0,7);ctx.stroke();
  for(let e=0;e<n;e++){const a=t*(0.8/(k+1))+e*2*Math.PI/n;ctx.fillStyle=k===sh.length-1?C.blue:C.g;ctx.beginPath();ctx.arc(cx+R*Math.cos(a),cy+R*Math.sin(a),5,0,7);ctx.fill();}});
 const x=o.W*0.68;text(ctx,EL[Z],x,o.H/2-20,C.g,"left","700 46px Fraunces, serif");text(ctx,NAMES[Z],x,o.H/2+10,C.ink,"left","600 16px Inter");text(ctx,`${MASS[Z]}`,x-4,o.H/2-62,C.muted,"left","13px Inter");
 const outer=sh[sh.length-1];const group=Z===2?"0 (full shell)":outer===8?"0":Z<=2?outer:(outer>=3?outer:outer);
 r.innerText=`${NAMES[Z]}: ${Z} protons, ${MASS[Z]-Z} neutrons (most common isotope), ${Z} electrons\nElectron arrangement: ${sh.join(", ")}   Period ${sh.length}   Group ${group}`;};
loop(o,dt=>{t+=dt;o.redraw();});}};

A.titration={title:"Titration curve (adding 0.100 M NaOH to 25.0 cm³ of 0.100 M acid)",help:"Add alkali from the burette. Compare a strong acid (HCl) with a weak acid (ethanoic acid). Watch where the indicator changes colour.",
init(el){const o=canvas(el,320);const v=controls(el,[{id:"acid",label:"Acid",options:[["s","Strong: HCl"],["w","Weak: CH₃COOH (Ka 1.8×10⁻⁵)"]],value:"s"},{id:"ind",label:"Indicator",options:[["pp","Phenolphthalein (8.3–10)"],["mo","Methyl orange (3.1–4.4)"]],value:"pp"},{id:"V",label:"NaOH added",min:0,max:50,step:.1,value:10,unit:" cm³"}],()=>o.redraw());const r=readout(el);
const pH=(V,acid)=>{const na=0.1*25e-3,nb=0.1*V*1e-3,vol=(25+V)*1e-3;
 if(acid==="s"){if(Math.abs(na-nb)<1e-9)return 7;if(na>nb)return -Math.log10((na-nb)/vol);return 14+Math.log10((nb-na)/vol);}
 const Ka=1.8e-5;if(nb===0){const h=Math.sqrt(Ka*0.1);return -Math.log10(h);}if(nb<na){return -Math.log10(Ka)+Math.log10(nb/(na-nb));}
 if(Math.abs(nb-na)<1e-9){const Kb=1e-14/Ka,c=na/vol,oh=Math.sqrt(Kb*c);return 14+Math.log10(oh);}return 14+Math.log10((nb-na)/vol);};
const col=(p)=>v.ind==="pp"?(p<8.3?"rgba(255,255,255,.9)":p>10?"#e0389c":`rgba(224,56,156,${(p-8.3)/1.7})`):(p<3.1?"#e23b3b":p>4.4?"#f2c14e":"#f08a3c");
o.redraw=()=>{clear(o);const gw=o.W*0.7;const sub={ctx:o.ctx,W:gw,H:o.H};const P=plot(sub,0,50,0,14,32);P.axes("V(NaOH) / cm³","pH",[5,2]);const ctx=o.ctx;
 const [lo,hi]=v.ind==="pp"?[8.3,10]:[3.1,4.4];ctx.fillStyle="rgba(47,111,214,.12)";ctx.fillRect(P.X(0),P.Y(hi),P.X(50)-P.X(0),P.Y(lo)-P.Y(hi));
 P.fn(x=>pH(x,v.acid),C.g,2.5,0,50);const p=pH(v.V,v.acid);P.dot(v.V,p,C.coralD,6);
 if(v.acid==="w"){P.dot(12.5,pH(12.5,"w"),C.blue,4,"½ eq: pH = pKa");}
 const fx=gw+(o.W-gw)/2,fy=o.H-50;ctx.fillStyle=col(p);ctx.strokeStyle=C.g;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(fx-12,fy-90);ctx.lineTo(fx-12,fy-50);ctx.lineTo(fx-45,fy+30);ctx.lineTo(fx+45,fy+30);ctx.lineTo(fx+12,fy-50);ctx.lineTo(fx+12,fy-90);ctx.stroke();
 ctx.beginPath();ctx.moveTo(fx-30,fy);ctx.lineTo(fx-45,fy+30);ctx.lineTo(fx+45,fy+30);ctx.lineTo(fx+30,fy);ctx.closePath();ctx.fill();ctx.stroke();
 r.innerText=`After ${v.V.toFixed(1)} cm³: pH = ${p.toFixed(2)}\nEquivalence at 25.0 cm³ (pH ${pH(25,v.acid).toFixed(2)}). ${v.acid==="w"?"Weak acid + strong base: use phenolphthalein; methyl orange changes too early.":"Strong acid + strong base: the vertical section is long, so either indicator works."}`;};o.redraw();}};

/* ---------------- BIOLOGY ---------------- */
A.diffusion={title:"Diffusion & osmosis across a membrane",help:"Particles move randomly. More cross from the crowded side than the other, so there's a net movement down the concentration gradient. In osmosis mode only small water molecules fit through.",
init(el){const o=canvas(el,300);const v=controls(el,[{id:"mode",label:"Mode",options:[["d","Diffusion (all particles pass)"],["o","Osmosis (partially permeable)"]],value:"d"},{id:"T",label:"Temperature",min:10,max:60,step:5,value:30,unit:" °C"}],()=>reset());const r=readout(el);
let ps=[];buttons(el,[["↺ Reset",()=>reset(),"coral"]]);
function reset(){ps=[];const mid=o.W/2;if(v.mode==="d"){for(let i=0;i<90;i++)ps.push({x:10+Math.random()*(mid-20),y:10+Math.random()*(o.H-20),a:Math.random()*7,big:false});for(let i=0;i<10;i++)ps.push({x:mid+10+Math.random()*(mid-20),y:10+Math.random()*(o.H-20),a:Math.random()*7,big:false});}
 else{for(let i=0;i<60;i++)ps.push({x:10+Math.random()*(mid-20),y:10+Math.random()*(o.H-20),a:Math.random()*7,big:false});for(let i=0;i<30;i++)ps.push({x:mid+10+Math.random()*(mid-20),y:10+Math.random()*(o.H-20),a:Math.random()*7,big:false});for(let i=0;i<22;i++)ps.push({x:mid+14+Math.random()*(mid-28),y:14+Math.random()*(o.H-28),a:Math.random()*7,big:true});}}
o.redraw=()=>{clear(o);const ctx=o.ctx,mid=o.W/2;ctx.strokeStyle=C.g;ctx.lineWidth=2;ctx.strokeRect(1,1,o.W-2,o.H-2);
 ctx.setLineDash([10,8]);ctx.lineWidth=4;ctx.strokeStyle=C.g2;ctx.beginPath();ctx.moveTo(mid,0);ctx.lineTo(mid,o.H);ctx.stroke();ctx.setLineDash([]);
 ps.forEach(p=>{ctx.fillStyle=p.big?C.purple:(v.mode==="o"?C.blue:C.coral);ctx.beginPath();ctx.arc(p.x,p.y,p.big?9:4,0,7);ctx.fill();});
 const L=ps.filter(p=>!p.big&&p.x<mid).length,R=ps.filter(p=>!p.big&&p.x>=mid).length;
 r.innerText=v.mode==="d"?`Left: ${L}   Right: ${R}\nNet movement from high to low concentration until evenly spread (dynamic equilibrium).`:`Water molecules (blue) left: ${L}   right: ${R}   Solute (purple) can't cross.\nWater moves from the dilute solution (left) into the concentrated solution (right).`;};
loop(o,dt=>{const mid=o.W/2,sp=30+v.T*3;ps.forEach(p=>{p.a+=(Math.random()-.5)*1.2;const s=sp*(p.big?0.4:1);let nx=p.x+Math.cos(p.a)*s*dt,ny=p.y+Math.sin(p.a)*s*dt;const r=p.big?9:4;
 if(nx<r||nx>o.W-r){p.a=Math.PI-p.a;nx=Math.max(r,Math.min(o.W-r,nx));}if(ny<r||ny>o.H-r){p.a=-p.a;ny=Math.max(r,Math.min(o.H-r,ny));}
 const crossing=(p.x<mid)!==(nx<mid);if(crossing){const pore=Math.abs(((ny%36)+36)%36-18)<9;if(p.big||!pore){p.a=Math.PI-p.a;nx=p.x;}}
 if(p.big&&nx<mid+r){nx=mid+r;p.a=Math.PI-p.a;}
 p.x=nx;p.y=ny;});o.redraw();});reset();}};

A.enzyme={title:"Enzyme activity: temperature & pH",help:"Rate rises with temperature (more collisions) until the optimum; above it the active site changes shape and the enzyme denatures.",
init(el){const o=canvas(el,320);const v=controls(el,[{id:"x",label:"Factor",options:[["T","Temperature"],["pH","pH"]],value:"T"},{id:"T",label:"Temperature",min:0,max:80,step:1,value:37,unit:" °C"},{id:"pH",label:"pH",min:1,max:13,step:.1,value:7},{id:"opt",label:"Enzyme",options:[["h","Human enzyme (opt 37 °C, pH 7)"],["p","Pepsin (opt 37 °C, pH 2)"],["t","Thermophile (opt 70 °C, pH 7)"]],value:"h"}],()=>o.redraw());const r=readout(el);
const E=()=>({h:{To:37,pHo:7},p:{To:37,pHo:2},t:{To:70,pHo:7}})[v.opt];
const rateT=T=>{const {To}=E();const up=Math.exp((T-To)/14);const den=1/(1+Math.exp((T-(To+6))/2.5));return Math.max(0,up*den);};
const ratePH=p=>Math.exp(-((p-E().pHo)**2)/(2*1.1*1.1));
o.redraw=()=>{clear(o);const gw=o.W*0.65;const sub={ctx:o.ctx,W:gw,H:o.H};const ctx=o.ctx;
 const isT=v.x==="T";const f=isT?rateT:ratePH;const mx=isT?Math.max(...Array.from({length:81},(_,i)=>rateT(i))):1;
 const P=plot(sub,isT?0:1,isT?80:13,0,1.1,32);P.axes(isT?"temperature / °C":"pH","rate",[isT?10:1,0.2]);P.fn(x=>f(x)/mx);const xv=isT?v.T:v.pH;const y=f(xv)/mx;P.dot(xv,y,C.g,6);
 const T=v.T;
 const warp=isT?(T>E().To+2?Math.min(1,(T-E().To-2)/12):0):Math.min(1,Math.abs(v.pH-E().pHo)/4);
 const cx=gw+(o.W-gw)/2,cy=o.H/2;ctx.fillStyle=C.g2;ctx.beginPath();for(let a=0;a<=Math.PI*2+0.01;a+=0.05){const rr=60+(a>-0.6&&a<0.6?0:0)+warp*12*Math.sin(5*a+1);const x=cx+rr*Math.cos(a),yy=cy+rr*Math.sin(a);a?ctx.lineTo(x,yy):ctx.moveTo(x,yy);}ctx.fill();
 ctx.fillStyle="#fff";ctx.beginPath();const sw=18+warp*10,sh=18-warp*12;ctx.moveTo(cx+62,cy-sw);ctx.lineTo(cx+25,cy-Math.max(4,sh));ctx.lineTo(cx+25,cy+Math.max(4,sh));ctx.lineTo(cx+62,cy+sw);ctx.fill();
 ctx.fillStyle=C.coral;const sx=cx+(warp<0.4?40:85);ctx.beginPath();ctx.moveTo(sx+30,cy-18);ctx.lineTo(sx-6,cy-12);ctx.lineTo(sx-6,cy+12);ctx.lineTo(sx+30,cy+18);ctx.fill();
 text(ctx,warp<0.4?"substrate fits active site":"active site changed shape",cx,o.H-20,C.muted,"center");
 r.innerText=`Relative rate: ${(y*100).toFixed(0)}% of maximum\n${warp>0.6?"Enzyme is denatured: the substrate no longer fits the active site.":isT&&v.T<E().To?"Below the optimum: particles have less kinetic energy, so fewer successful collisions.":"Close to the optimum: the active site is the right shape."}`;};o.redraw();}};

A.punnett={title:"Punnett square (monohybrid cross)",help:"Pick each parent's genotype. The square shows every combination of alleles the offspring could inherit, each with a 1 in 4 chance.",
init(el){const o=canvas(el,300);const G=[["AA","AA (homozygous dominant)"],["Aa","Aa (heterozygous)"],["aa","aa (homozygous recessive)"]];
const v=controls(el,[{id:"p1",label:"Parent 1",options:G,value:"Aa"},{id:"p2",label:"Parent 2",options:G,value:"Aa"},{id:"L",label:"Gene",options:[["A","Generic (A/a)"],["F","Cystic fibrosis (F normal / f)"],["T","Tall/short pea plant (T/t)"]],value:"A"}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const ctx=o.ctx;const L=v.L,sub=s=>s.replace(/A/g,L).replace(/a/g,L.toLowerCase());const p1=sub(v.p1),p2=sub(v.p2);
 const s=Math.min(80,(o.H-60)/2.2),x0=o.W/2-s*1.5,y0=40;
 text(ctx,"Parent 2 →",x0+s*2,y0-18,C.muted,"center");text(ctx,"Parent 1 ↓",x0-10,y0+s*0.6,C.muted,"right");
 const kids={};for(let i=0;i<2;i++){text(ctx,p2[i],x0+s*(1.5+i),y0+s*0.6,C.blue,"center","700 22px Inter");text(ctx,p1[i],x0+s*0.5,y0+s*(1.6+i),C.coralD,"center","700 22px Inter");
  for(let j=0;j<2;j++){const g=[p1[j],p2[i]].sort((a,b)=>a===a.toUpperCase()?-1:1).join("");kids[g]=(kids[g]||0)+1;const dom=g!==g.toLowerCase();
   ctx.fillStyle=dom?C.green||"#e3efe9":"#ffe4de";ctx.fillStyle=dom?"#e3efe9":"#ffe4de";ctx.fillRect(x0+s*(1+i),y0+s*(1+j),s,s);ctx.strokeStyle=C.g;ctx.lineWidth=2;ctx.strokeRect(x0+s*(1+i),y0+s*(1+j),s,s);
   text(ctx,g,x0+s*(1.5+i),y0+s*(1.6+j),C.ink,"center","700 22px Inter");}}
 const dom=Object.entries(kids).filter(([g])=>g!==g.toLowerCase()).reduce((a,[,n])=>a+n,0);
 const names={A:["dominant phenotype","recessive phenotype"],F:["no cystic fibrosis","cystic fibrosis"],T:["tall","short"]}[L];
 r.innerText=`Genotypes: ${Object.entries(kids).map(([g,n])=>`${g} ${n}/4 (${n*25}%)`).join(", ")}\nPhenotypes: ${names[0]} ${dom}/4 (${dom*25}%), ${names[1]} ${4-dom}/4 (${(4-dom)*25}%). Ratio ${dom}:${4-dom}`;};o.redraw();}};

window.ANIMS=A;
function drag(o,getPts,onDrag,R=16){let i=-1;const pos=e=>{const b=o.c.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top];};
 o.c.style.cursor="grab"; o.c.style.touchAction="none";
 o.c.addEventListener("pointerdown",e=>{const p=pos(e);const pts=getPts();let best=R;pts.forEach((q,k)=>{const d=Math.hypot(p[0]-q[0],p[1]-q[1]);if(d<best){best=d;i=k;}});if(i>=0){o.c.setPointerCapture(e.pointerId);e.preventDefault();}});
 o.c.addEventListener("pointermove",e=>{if(i<0)return;const p=pos(e);onDrag(i,p[0],p[1]);o.redraw();});
 const up=()=>i=-1;o.c.addEventListener("pointerup",up);o.c.addEventListener("pointercancel",up);}
function poly(ctx,pts,fill,stroke,w=2){ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=w;ctx.stroke();}}
function line(ctx,x1,y1,x2,y2,col,w=2,dash){ctx.strokeStyle=col;ctx.lineWidth=w;ctx.setLineDash(dash||[]);ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();ctx.setLineDash([]);}
function dot(ctx,x,y,col,r=5){if(r<7)r*=1.2;ctx.fillStyle=col;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();}
function arc(ctx,x,y,r,a0,a1,col,w=2,fill){ctx.beginPath();if(fill){ctx.moveTo(x,y);}ctx.arc(x,y,r,a0,a1,a1<a0);if(fill){ctx.closePath();ctx.fillStyle=fill;ctx.fill();}ctx.strokeStyle=col;ctx.lineWidth=w;ctx.stroke();}
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b];}return a;};
function frac(n,d){if(d<0){n=-n;d=-d;}const g=gcd(n,d)||1;n/=g;d/=g;return d===1?`${n}`:`${n}/${d}`;}
/* Puts an animation in a box, with its title, a note on what to try, and a button to make it fill the screen. */
function mount(el,id,tag="h4"){const X=A[id];if(!X){el.remove();return;}
  el.classList.add("sim-on");el.innerHTML=`<div class="sim-top"><${tag}></${tag}>${X.d3?'<span class="tag3d">3D</span>':""}<button type="button" class="sim-exp"></button></div><p class="muted small sim-help"></p><div class="sim-body"></div>`;
  el.querySelector(tag).textContent=X.title;const h=el.querySelector(".sim-help");if(X.help)h.textContent=X.help;else h.remove();
  const b=el.querySelector(".sim-exp"),set=v=>{el.classList.toggle("sim-full",v);document.body.classList.toggle("sim-open",v);b.textContent=v?"Close":"Full screen";};set(false);
  b.onclick=()=>set(!el.classList.contains("sim-full"));document.addEventListener("keydown",e=>{if(e.key==="Escape"&&el.classList.contains("sim-full"))set(false);});
  try{X.init(el.querySelector(".sim-body"));}catch(e){console.error(e);el.remove();}}
window.KIT={gentle,soft,softBall,say:f=>{words=true;try{f();}finally{words=false;}},P0,mount,C,FONT,canvas,controls,readout,buttons,loop,plot,nice,clear,r2,r3,erf,Phi,text,arrow,drag,poly,line,dot,arc,gcd,frac,FUNCS};
})();
