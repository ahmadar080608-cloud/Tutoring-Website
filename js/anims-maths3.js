/* A-level Maths animations */
(function(){
const {C,canvas,controls,readout,buttons,loop,plot,clear,r2,r3,text,arrow,drag,poly,line,dot,arc,Phi}=KIT;
const A=window.ANIMS;
const B="600 14px Inter, sans-serif";
const rad=d=>d*Math.PI/180, deg=r=>r*180/Math.PI;
const sg=x=>x<0?`− ${Math.abs(r3(x))}`:`+ ${r3(x)}`;

/* Polynomials from roots */
A.polyroots={title:"Polynomials from their roots",help:"Set the roots. A repeated root touches the axis instead of crossing it. The sign of the leading coefficient flips the shape.",
init(el){const o=canvas(el,320);const v=controls(el,[{id:"deg",label:"Degree",options:[["3","Cubic"],["4","Quartic"]],value:"3"},{id:"k",label:"Leading coefficient",min:-2,max:2,step:.25,value:1},{id:"r1",label:"Root 1",min:-4,max:4,step:.5,value:-2},{id:"r2",label:"Root 2",min:-4,max:4,step:.5,value:1},{id:"r3",label:"Root 3",min:-4,max:4,step:.5,value:1},{id:"r4",label:"Root 4 (quartic)",min:-4,max:4,step:.5,value:3}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const rs=[v.r1,v.r2,v.r3].concat(v.deg==="4"?[v.r4]:[]);const f=x=>v.k*rs.reduce((p,q)=>p*(x-q),1);let top=1;for(let x=-5;x<=5;x+=0.1)top=Math.max(top,Math.abs(f(x)));top=Math.min(top,60);
 const P=plot(o,-5,5,-top*0.8,top*0.8);P.axes();P.fn(f);rs.forEach(q=>P.dot(q,0,C.g,5));P.dot(0,f(0),C.blue,4,`(0, ${r3(f(0))})`);
 const cnt={};rs.forEach(q=>cnt[q]=(cnt[q]||0)+1);
 r.innerText=`y = ${v.k}${rs.map(q=>`(x ${sg(-q)})`).join("")}\n${Object.entries(cnt).map(([q,c])=>c===1?`crosses at x = ${q}`:c===2?`touches at x = ${q} (double root)`:`flattens through x = ${q} (triple root)`).join("; ")}. y-intercept ${r3(f(0))}.`;};o.redraw();}};

/* Partial fractions */
A.partialfrac={title:"Partial fractions: splitting a fraction",help:"The red curve is (px + q)/((x − a)(x − b)). The two dashed curves are A/(x − a) and B/(x − b). Add them and you get the red curve exactly.",
init(el){const o=canvas(el,320);const v=controls(el,[{id:"p",label:"p",min:-5,max:5,step:1,value:5},{id:"q",label:"q",min:-6,max:6,step:1,value:1},{id:"a",label:"a",min:-3,max:3,step:1,value:1},{id:"b",label:"b",min:-3,max:3,step:1,value:-1}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const {p,q,a,b}=v;if(a===b){r.innerText="Choose a ≠ b (a repeated factor needs A/(x−a) + B/(x−a)²).";return;}const Aa=(p*a+q)/(a-b),Bb=(p*b+q)/(b-a);const P=plot(o,-5,5,-8,8);P.axes();
 const seg=(g,col,w,dash)=>{o.ctx.setLineDash(dash||[]);[[-5,Math.min(a,b)-0.02],[Math.min(a,b)+0.02,Math.max(a,b)-0.02],[Math.max(a,b)+0.02,5]].forEach(([s,e])=>P.fn(g,col,w,s,e));o.ctx.setLineDash([]);};
 seg(x=>Aa/(x-a),C.blue,1.8,[6,4]);seg(x=>Bb/(x-b),C.purple,1.8,[6,4]);seg(x=>(p*x+q)/((x-a)*(x-b)),C.coral,3);
 r.innerText=`(${p}x ${sg(q)})/((x ${sg(-a)})(x ${sg(-b)})) = ${r3(Aa)}/(x ${sg(-a)}) + ${r3(Bb)}/(x ${sg(-b)})\nCover-up: put x = ${a} → A = (${p}×${a} ${sg(q)})/(${a} ${sg(-b)}) = ${r3(Aa)}; put x = ${b} → B = ${r3(Bb)}`;};o.redraw();}};

/* Circle and line */
A.circleline={title:"Circles & lines: intersections and tangents",help:"Substitute the line into the circle to get a quadratic. Its discriminant says whether the line misses (< 0), touches (= 0, tangent) or cuts (> 0) the circle.",
init(el){const o=canvas(el,330);const v=controls(el,[{id:"a",label:"Centre x",min:-4,max:4,step:.5,value:1},{id:"b",label:"Centre y",min:-4,max:4,step:.5,value:-1},{id:"r",label:"Radius",min:1,max:5,step:.5,value:3},{id:"m",label:"Line gradient",min:-3,max:3,step:.25,value:1},{id:"c",label:"Line intercept",min:-8,max:8,step:.25,value:1}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const {a,b,m,c}=v;const R=v.r;const P=plot(o,-7,7,-6,6,26);P.axes("x","y",[1,1]);const ctx=o.ctx;ctx.strokeStyle=C.coral;ctx.lineWidth=2.5;ctx.beginPath();ctx.ellipse(P.X(a),P.Y(b),Math.abs(P.X(a+R)-P.X(a)),Math.abs(P.Y(b+R)-P.Y(b)),0,0,7);ctx.stroke();P.dot(a,b,C.coralD,4,`(${a}, ${b})`);P.fn(x=>m*x+c,C.blue,2);
 const A2=1+m*m,B2=2*m*(c-b)-2*a,C2=a*a+(c-b)**2-R*R,D=B2*B2-4*A2*C2;let msg;
 if(D>1e-9){const x1=(-B2-Math.sqrt(D))/(2*A2),x2=(-B2+Math.sqrt(D))/(2*A2);[x1,x2].forEach(x=>P.dot(x,m*x+c,C.g,6));msg=`two intersections: (${r2(x1)}, ${r2(m*x1+c)}) and (${r2(x2)}, ${r2(m*x2+c)})`;}else if(Math.abs(D)<=1e-9){const x=-B2/(2*A2);P.dot(x,m*x+c,C.g,6);msg="one point: the line is a tangent";}else msg="no intersection: the line misses";
 r.innerText=`Circle: (x ${sg(-a)})² + (y ${sg(-b)})² = ${R*R}   Line: y = ${m}x ${sg(c)}\nSubstituting gives ${r3(A2)}x² ${sg(B2)}x ${sg(C2)} = 0, discriminant = ${r3(D)} → ${msg}`;};o.redraw();}};

/* Parametric curves */
const PAR={circ:[t=>2*Math.cos(t),t=>2*Math.sin(t),t=>-2*Math.sin(t),t=>2*Math.cos(t),"x = 2cos t, y = 2sin t",2*Math.PI],ell:[t=>3*Math.cos(t),t=>2*Math.sin(t),t=>-3*Math.sin(t),t=>2*Math.cos(t),"x = 3cos t, y = 2sin t",2*Math.PI],par:[t=>t*t,t=>2*t,t=>2*t,()=>2,"x = t², y = 2t",2.4],cyc:[t=>0.6*(t-Math.sin(t))-3.7,t=>0.6*(1-Math.cos(t)),t=>0.6*(1-Math.cos(t)),t=>0.6*Math.sin(t),"cycloid x = t − sin t, y = 1 − cos t (scaled)",4*Math.PI],lis:[t=>3*Math.sin(2*t),t=>2.5*Math.sin(3*t),t=>6*Math.cos(2*t),t=>7.5*Math.cos(3*t),"x = 3sin 2t, y = 2.5sin 3t",2*Math.PI]};
A.parametric={title:"Parametric curves",help:"t is like a clock. As t increases the point moves along the curve; dy/dx = (dy/dt)/(dx/dt).",
init(el){const o=canvas(el,320);const v=controls(el,[{id:"c",label:"Curve",options:Object.keys(PAR).map(k=>[k,PAR[k][4]]),value:"ell"}],()=>{t=0;});const r=readout(el);let t=0;
o.redraw=()=>{clear(o);const [fx,fy,dx,dy,nm,T]=PAR[v.c];const lo=v.c==="par"?-T:0;const P=plot(o,-5,5,-4,4,26);P.axes("x","y",[1,1]);const ctx=o.ctx;
 ctx.strokeStyle=C.g3;ctx.lineWidth=1.5;ctx.beginPath();for(let i=0;i<=400;i++){const s=lo+(T-lo)*i/400;i?ctx.lineTo(P.X(fx(s)),P.Y(fy(s))):ctx.moveTo(P.X(fx(s)),P.Y(fy(s)));}ctx.stroke();
 const tt=lo+((t%1))*(T-lo);ctx.strokeStyle=C.coral;ctx.lineWidth=3;ctx.beginPath();for(let i=0;i<=200;i++){const s=lo+(tt-lo)*i/200;i?ctx.lineTo(P.X(fx(s)),P.Y(fy(s))):ctx.moveTo(P.X(fx(s)),P.Y(fy(s)));}ctx.stroke();
 const x=fx(tt),y=fy(tt),g=dy(tt)/dx(tt);P.dot(x,y,C.g,6);if(isFinite(g)&&Math.abs(g)<50)P.fn(X=>y+g*(X-x),C.blue,1.5,x-1.5,x+1.5);
 r.innerText=`${nm}\nt = ${r2(tt)}: (${r2(x)}, ${r2(y)}), dy/dx = ${isFinite(g)&&Math.abs(g)<1e6?r3(g):"undefined (vertical tangent)"}`;};
loop(o,dt=>{t+=dt*0.12;o.redraw();});}};

/* Pascal's triangle and binomial expansion */
A.pascal={title:"Binomial expansion & Pascal's triangle",help:"Row n of Pascal's triangle gives the coefficients nCr of (a + bx)ⁿ. Each term is nCr × aⁿ⁻ʳ × (bx)ʳ.",
init(el){const o=canvas(el,320);const v=controls(el,[{id:"n",label:"n",min:0,max:9,step:1,value:4},{id:"a",label:"a",min:-3,max:3,step:1,value:1},{id:"b",label:"b",min:-3,max:3,step:1,value:2}],()=>o.redraw());const r=readout(el);
const C_=(n,k)=>{let x=1;for(let i=1;i<=k;i++)x=x*(n-i+1)/i;return Math.round(x);};
o.redraw=()=>{clear(o);const ctx=o.ctx;const N=v.n;const rows=10,cw=Math.min(44,(o.W-20)/10),rh=28;
 for(let n=0;n<rows;n++)for(let k=0;k<=n;k++){const x=o.W/2+(k-n/2)*cw,y=24+n*rh;const on=n===N;text(ctx,String(C_(n,k)),x,y+5,on?C.coralD:C.muted,"center",on?"700 15px Inter":"12px Inter");}
 const terms=[...Array(N+1)].map((_,k)=>{const c=C_(N,k)*Math.pow(v.a,N-k)*Math.pow(v.b,k);return {c,k};});
 r.innerText=`(${v.a} ${sg(v.b)}x)^${N} = ${terms.map(({c,k})=>`${r3(c)}${k?"x"+(k>1?"^"+k:""):""}`).join(" + ").replace(/\+ -/g,"− ")}\nTerm in x^r: ${N}Cr × ${v.a}^(${N}−r) × ${v.b}^r. For non-integer n use (1 + x)ⁿ = 1 + nx + n(n−1)x²/2! + …, valid for |x| < 1.`;};o.redraw();}};

/* Arithmetic & geometric series */
A.series={title:"Arithmetic & geometric series",help:"Bars show the terms; the line shows the running total Sₙ. A geometric series with |r| < 1 converges to S∞.",
init(el){const o=canvas(el,300);const v=controls(el,[{id:"t",label:"Type",options:[["geo","Geometric"],["ari","Arithmetic"]],value:"geo"},{id:"a",label:"First term a",min:-10,max:20,step:1,value:12},{id:"d",label:"Common difference d / ratio r",min:-2,max:3,step:.05,value:.5},{id:"n",label:"Number of terms n",min:1,max:20,step:1,value:10}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const {a,d,n}=v;const geo=v.t==="geo";const u=k=>geo?a*Math.pow(d,k-1):a+(k-1)*d;const S=[];let s=0;for(let k=1;k<=n;k++){s+=u(k);S.push(s);}const vals=[...S,...S.map((_,i)=>u(i+1)),0];const lo=Math.min(...vals),hi=Math.max(...vals);const P=plot(o,0.3,n+0.7,lo-(hi-lo)*0.05-0.1,hi+(hi-lo)*0.1+0.1,46);P.axes("n","",[KIT.nice(n),KIT.nice(hi-lo||1)]);const ctx=o.ctx;const w=(P.X(1)-P.X(0))*0.55;
 for(let k=1;k<=n;k++){const y=u(k);ctx.fillStyle="rgba(255,111,89,.75)";ctx.fillRect(P.X(k)-w/2,Math.min(P.Y(0),P.Y(y)),w,Math.abs(P.Y(y)-P.Y(0)));}
 ctx.strokeStyle=C.blue;ctx.lineWidth=2.5;ctx.beginPath();S.forEach((y,i)=>i?ctx.lineTo(P.X(i+1),P.Y(y)):ctx.moveTo(P.X(1),P.Y(y)));ctx.stroke();S.forEach((y,i)=>P.dot(i+1,y,C.blue,3));
 let extra="";if(geo&&Math.abs(d)<1){const inf=a/(1-d);P.fn(()=>inf,C.purple,1.5);extra=`   S∞ = a/(1 − r) = ${r3(inf)} (purple line)`;}else if(geo)extra="   |r| ≥ 1, so no sum to infinity";
 r.innerText=geo?`uₙ = ${a} × ${d}^(n−1). u${n} = ${r3(u(n))}\nSₙ = a(1 − rⁿ)/(1 − r) = ${r3(S[n-1])}${extra}`:`uₙ = ${a} + (n − 1) × ${d}. u${n} = ${r3(u(n))}\nSₙ = n/2 (2a + (n − 1)d) = ${r3(S[n-1])}`;};o.redraw();}};

/* Radians, arcs, small angles */
A.radians={title:"Radians, arc length & sector area",help:"One radian is the angle when the arc equals the radius. Compare sin θ with θ for small angles.",
init(el){const o=canvas(el,300);const v=controls(el,[{id:"r",label:"Radius r",min:1,max:8,step:.5,value:5},{id:"t",label:"Angle θ (radians)",min:0.05,max:6.28,step:.01,value:1}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const ctx=o.ctx;const {r:R,t}=v;const k=Math.min(18,(o.H-40)/(2*R)),cx=o.W*0.32,cy=o.H/2;arc(ctx,cx,cy,R*k,0,-t,C.g,1.5,"rgba(255,111,89,.3)");ctx.strokeStyle=C.coralD;ctx.lineWidth=4;ctx.beginPath();ctx.arc(cx,cy,R*k,0,-t,true);ctx.stroke();ctx.strokeStyle=C.grid;ctx.lineWidth=1;ctx.beginPath();ctx.arc(cx,cy,R*k,0,7);ctx.stroke();
 line(ctx,cx,cy,cx+R*k,cy,C.g,2);line(ctx,cx,cy,cx+R*k*Math.cos(t),cy-R*k*Math.sin(t),C.g,2);text(ctx,"θ",cx+18,cy-8,C.ink,"left",B);
 const x0=o.W*0.62;text(ctx,`θ = ${t} rad = ${r3(deg(t))}°`,x0,60,C.ink,"left",B);text(ctx,`arc = rθ = ${r3(R*t)}`,x0,95,C.coralD,"left",B);text(ctx,`area = ½r²θ = ${r3(0.5*R*R*t)}`,x0,130,C.coralD,"left",B);
 text(ctx,`sin θ = ${r3(Math.sin(t))}   vs θ = ${t}`,x0,180,C.blue,"left","13px Inter");text(ctx,`cos θ = ${r3(Math.cos(t))}   vs 1 − θ²/2 = ${r3(1-t*t/2)}`,x0,205,C.blue,"left","13px Inter");text(ctx,`tan θ = ${r3(Math.tan(t))}   vs θ = ${t}`,x0,230,C.blue,"left","13px Inter");
 r.innerText=`Small-angle approximations are good when θ is small (try θ < 0.2): error in sin θ ≈ θ is ${r3(Math.abs(Math.sin(t)-t))}.`;};o.redraw();}};

/* R-formula */
A.rformula={title:"a sin θ + b cos θ = R sin(θ + α)",help:"Adding a sine wave and a cosine wave always gives a single sine wave, shifted by α and stretched by R.",
init(el){const o=canvas(el,300);const v=controls(el,[{id:"a",label:"a (sin coefficient)",min:-5,max:5,step:.5,value:3},{id:"b",label:"b (cos coefficient)",min:-5,max:5,step:.5,value:4}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const {a,b}=v;const R=Math.hypot(a,b),al=Math.atan2(b,a);const P=plot(o,0,2*Math.PI,-7,7,34);P.axes("θ","",[Math.PI/2,1]);P.fn(t=>a*Math.sin(t),C.blue,1.5);P.fn(t=>b*Math.cos(t),C.purple,1.5);P.fn(t=>R*Math.sin(t+al),C.coral,3.5);
 const tm=((Math.PI/2-al)%(2*Math.PI)+2*Math.PI)%(2*Math.PI);P.dot(tm,R,C.g,5,`max ${r3(R)}`);
 r.innerText=`R = √(a² + b²) = √(${a*a} + ${b*b}) = ${r3(R)}   tan α = b/a → α = ${r3(al)} rad (${r3(deg(al))}°)\n${a} sin θ ${sg(b)} cos θ = ${r3(R)} sin(θ ${sg(al)}). Max ${r3(R)} at θ = ${r3(tm)}; min ${r3(-R)}.`;};o.redraw();}};

/* Exponentials and logs */
A.explog={title:"Exponentials & logarithms",help:"y = aˣ and y = logₐ x are reflections of each other in y = x. Move the point to see the swap.",
init(el){const o=canvas(el,320);const v=controls(el,[{id:"a",label:"Base a",min:0.3,max:5,step:.1,value:2},{id:"x",label:"x",min:-3,max:3,step:.1,value:1.5}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const {a,x}=v;if(Math.abs(a-1)<1e-6){r.innerText="Base 1 doesn't work: 1ˣ = 1 for every x.";return;}const P=plot(o,-4,6,-4,6,26);P.axes("x","y",[1,1]);P.fn(t=>t,C.muted,1);P.fn(t=>Math.pow(a,t),C.coral,2.5);P.fn(t=>Math.log(t)/Math.log(a),C.blue,2.5,0.01,6);
 const y=Math.pow(a,x);P.dot(x,y,C.coralD,6,`(${r2(x)}, ${r2(y)})`);P.dot(y,x,C.blue,6,`(${r2(y)}, ${r2(x)})`);
 r.innerText=`${a}^${x} = ${r3(y)}  ⟺  log${a}(${r3(y)}) = ${x}\nln y = x ln a, so the gradient of y = aˣ at x is aˣ ln a = ${r3(y*Math.log(a))}. Only base e makes the gradient equal the height.`;};o.redraw();}};

/* Differentiation from first principles */
A.firstprinciples={title:"Differentiation from first principles",help:"The chord joins x and x + h. As h shrinks, the chord's gradient approaches the tangent's gradient. Press play to shrink h.",
init(el){const o=canvas(el,320);const v=controls(el,[{id:"f",label:"f(x)",options:[["sq","x²"],["cub","x³"],["sin","sin x"]],value:"sq"},{id:"x",label:"x",min:-2,max:2,step:.1,value:1},{id:"h",label:"h",min:0.01,max:2,step:.01,value:1.5}],()=>o.redraw());const r=readout(el);let play=false;
buttons(el,[["▶ Shrink h",()=>{play=true;v._set_h(1.5);},"coral"]]);
const F={sq:[x=>x*x,x=>2*x,"2x"],cub:[x=>x**3,x=>3*x*x,"3x²"],sin:[Math.sin,Math.cos,"cos x"]};
o.redraw=()=>{clear(o);const [f,d,dl]=F[v.f];const {x,h}=v;const P=plot(o,-3,3.5,-3,9);P.axes();P.fn(f);const y0=f(x),y1=f(x+h),m=(y1-y0)/h;P.fn(t=>y0+m*(t-x),C.blue,2);P.fn(t=>y0+d(x)*(t-x),C.g,1.5);P.dot(x,y0,C.coralD,6,"x");P.dot(x+h,y1,C.blue,6,"x + h");
 r.innerText=`Chord gradient = [f(x + h) − f(x)]/h = (${r3(y1)} − ${r3(y0)})/${h} = ${r3(m)}\nAs h → 0 this tends to f′(x) = ${dl} = ${r3(d(x))} (green tangent)${v.f==="sq"?`. For x²: [(x+h)² − x²]/h = 2x + h → 2x.`:""}`;};
loop(o,dt=>{if(play){const nh=v.h*Math.pow(0.4,dt);v._set_h(Math.max(0.01,+nh.toFixed(3)));if(nh<=0.011)play=false;o.redraw();}});o.redraw();}};

/* Slope fields */
const DE={ky:[(x,y)=>0.5*y,"dy/dx = 0.5y (exponential growth)"],x:[(x,y)=>x,"dy/dx = x"],xy:[(x,y)=>-x*y,"dy/dx = −xy"],xmy:[(x,y)=>x-y,"dy/dx = x − y"],circ:[(x,y)=>y===0?1e6:-x/y,"dy/dx = −x/y (circles)"]};
A.slopefield={title:"Differential equations: slope fields",help:"Each dash shows the gradient the equation demands at that point. Click anywhere to start a solution curve there.",
init(el){const o=canvas(el,330);const v=controls(el,[{id:"e",label:"Equation",options:Object.keys(DE).map(k=>[k,DE[k][1]]),value:"ky"}],()=>{starts=[[0,1]];o.redraw();});const r=readout(el);let starts=[[0,1]],P;
o.c.addEventListener("click",e=>{const b=o.c.getBoundingClientRect();const px=e.clientX-b.left,py=e.clientY-b.top;const x=P.xmin+(px-34)/(o.W-46)*(P.xmax-P.xmin),y=P.ymin+((o.H-34)-py)/(o.H-46)*(P.ymax-P.ymin);starts.push([x,y]);if(starts.length>6)starts.shift();o.redraw();});
o.redraw=()=>{clear(o);const f=DE[v.e][0];P=plot(o,-4,4,-4,4);P.axes();const ctx=o.ctx;
 for(let x=-3.75;x<=4;x+=0.5)for(let y=-3.75;y<=4;y+=0.5){const m=f(x,y);const a=Math.atan(m);const L=0.18;line(ctx,P.X(x-L*Math.cos(a)),P.Y(y-L*Math.sin(a)),P.X(x+L*Math.cos(a)),P.Y(y+L*Math.sin(a)),C.g3,1.5);}
 starts.forEach(([x0,y0],i)=>{[1,-1].forEach(dir=>{ctx.strokeStyle=i===starts.length-1?C.coral:"rgba(255,111,89,.5)";ctx.lineWidth=2.5;ctx.beginPath();let x=x0,y=y0;ctx.moveTo(P.X(x),P.Y(y));const h=0.02*dir;for(let s=0;s<500;s++){const k1=f(x,y),k2=f(x+h/2,y+h/2*k1),k3=f(x+h/2,y+h/2*k2),k4=f(x+h,y+h*k3);const ny=y+h/6*(k1+2*k2+2*k3+k4);if(!isFinite(ny)||Math.abs(ny)>6||Math.abs(ny-y)>0.5)break;x+=h;y=ny;ctx.lineTo(P.X(x),P.Y(y));}ctx.stroke();});P.dot(x0,y0,C.coralD,5);});
 r.innerText=`${DE[v.e][1]}\nLatest start point (${r2(starts[starts.length-1][0])}, ${r2(starts[starts.length-1][1])}). Separating variables gives the exact family of curves; the start point fixes the constant.`;};o.redraw();}};

/* Newton–Raphson */
const NR={a:[x=>x*x-5,x=>2*x,"x² − 5"],b:[x=>x**3-2*x-5,x=>3*x*x-2,"x³ − 2x − 5"],c:[x=>Math.cos(x)-x,x=>-Math.sin(x)-1,"cos x − x"],d:[x=>Math.exp(x)-3,x=>Math.exp(x),"eˣ − 3"]};
A.newton={title:"Newton–Raphson: sliding down tangents",help:"From xₙ, follow the tangent down to the x-axis to get xₙ₊₁. Press Next step to iterate.",
init(el){const o=canvas(el,320);const v=controls(el,[{id:"f",label:"f(x)",options:Object.keys(NR).map(k=>[k,NR[k][2]]),value:"b"},{id:"x0",label:"x₀",min:-3,max:4,step:.1,value:3}],()=>{xs=[v.x0];o.redraw();});const r=readout(el);let xs=[3];
buttons(el,[["Next step ▶",()=>{const [f,d]=NR[v.f];const x=xs[xs.length-1];const nx=x-f(x)/d(x);if(isFinite(nx)&&xs.length<8)xs.push(nx);o.redraw();},"coral"],["↺ Reset",()=>{xs=[v.x0];o.redraw();}]]);
o.redraw=()=>{clear(o);const [f,d,nm]=NR[v.f];const P=plot(o,-3,4.5,-8,14);P.axes();P.fn(f);const ctx=o.ctx;
 xs.forEach((x,i)=>{if(i<xs.length-1){line(ctx,P.X(x),P.Y(0),P.X(x),P.Y(f(x)),C.muted,1,[3,3]);line(ctx,P.X(x),P.Y(f(x)),P.X(xs[i+1]),P.Y(0),C.blue,2);}P.dot(x,0,i===xs.length-1?C.coralD:C.g,5,i<4?`x${i}`:"");});
 r.innerText=`f(x) = ${nm}\n${xs.map((x,i)=>`x${i} = ${x.toFixed(6)}`).join("   ")}\nxₙ₊₁ = xₙ − f(xₙ)/f′(xₙ). It fails if f′(xₙ) ≈ 0 (a stationary point sends the tangent miles away).`;};o.redraw();}};

/* 3D vectors */
A.vectors3d={title:"Vectors in 3D",help:"Set the components and rotate the view. The dashed box shows how the i, j and k parts build the vector.",
init(el){const o=canvas(el,320);const v=controls(el,[{id:"x",label:"i component",min:-5,max:5,step:1,value:3},{id:"y",label:"j component",min:-5,max:5,step:1,value:4},{id:"z",label:"k component",min:-5,max:5,step:1,value:2},{id:"rot",label:"Rotate view",min:0,max:360,step:1,value:35,unit:"°"}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const ctx=o.ctx;const t=rad(v.rot),e=rad(25),s=22,cx=o.W/2,cy=o.H/2+20;const pr=(x,y,z)=>{const X=x*Math.cos(t)-y*Math.sin(t),Y=x*Math.sin(t)+y*Math.cos(t);return[cx+X*s,cy-(z*Math.cos(e)-Y*Math.sin(e))*s];};
 [[6,0,0,"x"],[0,6,0,"y"],[0,0,6,"z"]].forEach(([x,y,z,l])=>{arrow(ctx,...pr(0,0,0),...pr(x,y,z),C.g3);text(ctx,l,...pr(x*1.08,y*1.08,z*1.08),C.g,"center",B);});
 const {x,y,z}=v;const D=[[x,0,0],[x,y,0],[0,y,0],[0,0,0]];ctx.setLineDash([4,4]);ctx.strokeStyle=C.muted;ctx.lineWidth=1;ctx.beginPath();D.forEach((p,i)=>i?ctx.lineTo(...pr(...p)):ctx.moveTo(...pr(...p)));ctx.moveTo(...pr(x,y,0));ctx.lineTo(...pr(x,y,z));ctx.stroke();ctx.setLineDash([]);
 arrow(ctx,...pr(0,0,0),...pr(x,y,z),C.coral);dot(ctx,...pr(x,y,z),C.coralD,5);
 const m=Math.hypot(x,y,z);r.innerText=`v = ${x}i ${sg(y)}j ${sg(z)}k   |v| = √(${x*x} + ${y*y} + ${z*z}) = ${r3(m)}\nUnit vector = v/|v| = (${r3(x/m)}, ${r3(y/m)}, ${r3(z/m)})   Angle with x-axis: cos θ = ${x}/${r3(m)} → θ = ${r3(deg(Math.acos(x/m)))}°`;};o.redraw();}};

/* Box plots, SD and outliers */
A.boxplot={title:"Box plots, standard deviation & outliers",help:"Generate data and compare the box plot with the dot plot. Outliers are beyond 1.5 × IQR from the quartiles.",
init(el){const o=canvas(el,280);const v=controls(el,[{id:"sk",label:"Skew",options:[["0","Symmetric"],["1","Positive skew"],["-1","Negative skew"]],value:"0"},{id:"sp",label:"Spread",min:1,max:6,step:.5,value:3},{id:"out",label:"Add an outlier",options:[["0","No"],["1","Yes"]],value:"1"}],()=>gen());const r=readout(el);let d=[];
function gen(){d=[];for(let i=0;i<30;i++){let z=(Math.random()+Math.random()+Math.random()-1.5)*2;if(v.sk==="1")z=Math.abs(z)*1.3-0.8;if(v.sk==="-1")z=-Math.abs(z)*1.3+0.8;d.push(Math.max(0,Math.min(40,20+z*v.sp)));}if(v.out==="1")d.push(38.5);d=d.map(x=>Math.round(x*10)/10).sort((a,b)=>a-b);o.redraw();}
buttons(el,[["New data",gen]]);
o.redraw=()=>{clear(o);const ctx=o.ctx;const X=x=>30+(o.W-60)*x/40;const n=d.length;const q=p=>{const k=(n-1)*p,i=Math.floor(k);return d[i]+(d[Math.min(n-1,i+1)]-d[i])*(k-i);};const Q1=q(.25),Q2=q(.5),Q3=q(.75),I=Q3-Q1,lo=Q1-1.5*I,hi=Q3+1.5*I;
 const mean=d.reduce((a,b)=>a+b,0)/n,sd=Math.sqrt(d.reduce((a,b)=>a+b*b,0)/n-mean*mean);
 const cnt={};d.forEach(x=>{const k=Math.round(x);cnt[k]=(cnt[k]||0)+1;dot(ctx,X(x),110-(cnt[k]-1)*9,x<lo||x>hi?C.coralD:C.g2,4);});
 line(ctx,X(0),125,X(40),125,C.g,1.5);for(let i=0;i<=40;i+=5)text(ctx,String(i),X(i),140,C.muted,"center","11px Inter");
 const inl=d.filter(x=>x>=lo&&x<=hi);const y=195;line(ctx,X(inl[0]),y,X(Q1),y,C.g,2);line(ctx,X(Q3),y,X(inl[inl.length-1]),y,C.g,2);ctx.fillStyle="#e3efe9";ctx.fillRect(X(Q1),y-18,X(Q3)-X(Q1),36);ctx.strokeStyle=C.g;ctx.lineWidth=2;ctx.strokeRect(X(Q1),y-18,X(Q3)-X(Q1),36);line(ctx,X(Q2),y-18,X(Q2),y+18,C.coralD,3);[inl[0],inl[inl.length-1]].forEach(x=>line(ctx,X(x),y-10,X(x),y+10,C.g,2));d.filter(x=>x<lo||x>hi).forEach(x=>text(ctx,"×",X(x),y+6,C.coralD,"center","700 18px Inter"));
 line(ctx,X(mean),150,X(mean),240,C.blue,1.5,[4,4]);text(ctx,"mean",X(mean)+4,250,C.blue,"left","11px Inter");
 r.innerText=`Q1 = ${r2(Q1)}, median = ${r2(Q2)}, Q3 = ${r2(Q3)}, IQR = ${r2(I)}. Outliers: below ${r2(lo)} or above ${r2(hi)}\nMean = ${r2(mean)}, SD = ${r2(sd)}. ${Q2-Q1<Q3-Q2-0.5?"Q3 − Q2 > Q2 − Q1: positive skew.":Q2-Q1>Q3-Q2+0.5?"Q2 − Q1 > Q3 − Q2: negative skew.":"Roughly symmetric."}`;};gen();}};

/* Binomial distribution */
const nCr=(n,k)=>{let x=1;for(let i=1;i<=k;i++)x=x*(n-i+1)/i;return x;};const bp=(n,p,k)=>nCr(n,k)*Math.pow(p,k)*Math.pow(1-p,n-k);
A.binomialdist={title:"Binomial distribution X ~ B(n, p)",help:"Each bar is P(X = r). Shade a probability, and switch on the normal approximation to see when it fits well (np and n(1−p) both > 5).",
init(el){const o=canvas(el,300);const v=controls(el,[{id:"n",label:"n",min:1,max:50,step:1,value:20},{id:"p",label:"p",min:0.01,max:0.99,step:.01,value:.3},{id:"r",label:"r",min:0,max:50,step:1,value:6},{id:"m",label:"Find",options:[["eq","P(X = r)"],["le","P(X ≤ r)"],["ge","P(X ≥ r)"]],value:"le"},{id:"nor",label:"Normal approximation",options:[["0","Hide"],["1","Show"]],value:"0"}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const {n,p}=v;const rr=Math.min(v.r,n);const ps=[...Array(n+1)].map((_,k)=>bp(n,p,k));const top=Math.max(...ps)*1.15;const P=plot(o,-0.6,n+0.6,0,top,44);P.axes("r","P(X = r)",[KIT.nice(n),KIT.nice(top)]);const ctx=o.ctx;const w=Math.max(2,(P.X(1)-P.X(0))*0.8);
 const inS=k=>v.m==="eq"?k===rr:v.m==="le"?k<=rr:k>=rr;let tot=0;ps.forEach((q,k)=>{if(inS(k))tot+=q;ctx.fillStyle=inS(k)?C.coral:"#c9d8d2";ctx.fillRect(P.X(k)-w/2,P.Y(q),w,P.Y(0)-P.Y(q));});
 const mu=n*p,s=Math.sqrt(n*p*(1-p));if(v.nor==="1")P.fn(x=>Math.exp(-((x-mu)**2)/(2*s*s))/(s*Math.sqrt(2*Math.PI)),C.blue,2,-0.5,n+0.5);
 let approx="";if(v.nor==="1"){const z=v.m==="eq"?Phi((rr+0.5-mu)/s)-Phi((rr-0.5-mu)/s):v.m==="le"?Phi((rr+0.5-mu)/s):1-Phi((rr-0.5-mu)/s);approx=`\nNormal approx N(${r3(mu)}, ${r3(s*s)}) with continuity correction: ${z.toFixed(4)}`;}
 r.innerText=`${({eq:`P(X = ${rr})`,le:`P(X ≤ ${rr})`,ge:`P(X ≥ ${rr})`})[v.m]} = ${tot.toFixed(4)}   Mean np = ${r3(mu)}, variance np(1 − p) = ${r3(s*s)}${approx}`;};o.redraw();}};

/* Hypothesis test */
A.hyptest={title:"Hypothesis testing: critical regions",help:"Under H₀, X ~ B(n, p). The red bars are the critical region: results so unlikely we'd reject H₀. Is the observed value inside it?",
init(el){const o=canvas(el,300);const v=controls(el,[{id:"n",label:"n",min:5,max:50,step:1,value:20},{id:"p",label:"p under H₀",min:.05,max:.95,step:.05,value:.5},{id:"sig",label:"Significance level",options:[["0.1","10%"],["0.05","5%"],["0.01","1%"]],value:"0.05"},{id:"tail",label:"H₁",options:[["up","p > p₀ (upper tail)"],["lo","p < p₀ (lower tail)"],["two","p ≠ p₀ (two-tailed)"]],value:"up"},{id:"x",label:"Observed x",min:0,max:50,step:1,value:15}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const {n,p}=v;const a=+v.sig;const x=Math.min(v.x,n);const ps=[...Array(n+1)].map((_,k)=>bp(n,p,k));const cum=k=>ps.slice(0,k+1).reduce((s,q)=>s+q,0);
 const al=v.tail==="two"?a/2:a;let lo=-1,hi=n+1;if(v.tail!=="up"){while(lo+1<=n&&cum(lo+1)<=al)lo++;}if(v.tail!=="lo"){while(hi-1>=0&&1-cum(hi-2)<=al)hi--;}
 const inCR=k=>k<=lo||k>=hi;const top=Math.max(...ps)*1.15;const P=plot(o,-0.6,n+0.6,0,top,44);P.axes("x","P(X = x)",[KIT.nice(n),KIT.nice(top)]);const ctx=o.ctx;const w=Math.max(2,(P.X(1)-P.X(0))*0.8);
 ps.forEach((q,k)=>{ctx.fillStyle=inCR(k)?C.coral:"#c9d8d2";ctx.fillRect(P.X(k)-w/2,P.Y(q),w,P.Y(0)-P.Y(q));});line(ctx,P.X(x),P.Y(0),P.X(x),P.Y(top*0.95),C.blue,2.5);text(ctx,"observed",P.X(x)+4,P.Y(top*0.9),C.blue,"left","12px Inter");
 const pv=v.tail==="up"?1-cum(x-1):v.tail==="lo"?cum(x):Math.min(1,2*Math.min(cum(x),1-cum(x-1)));
 const cr=[lo>=0?`X ≤ ${lo}`:"",hi<=n?`X ≥ ${hi}`:""].filter(Boolean).join(" or ")||"none";
 r.innerText=`H₀: p = ${p}  H₁: ${({up:"p > ",lo:"p < ",two:"p ≠ "})[v.tail]}${p}   Critical region: ${cr}\n${v.tail==="two"?"p-value (2 × smaller tail)":"P(X "+(v.tail==="up"?"≥":"≤")+" "+x+")"} = ${pv.toFixed(4)} ${pv<=a?"≤":">"} ${a} → ${inCR(x)?"reject H₀: significant evidence for H₁":"do not reject H₀: insufficient evidence"}`;};o.redraw();}};

/* Inclined plane with friction */
A.incline={title:"Forces on an inclined plane",help:"Weight splits into mg sin θ down the slope and mg cos θ into it. Friction (up to μR) opposes motion. Press Release to see what happens.",
init(el){const o=canvas(el,320);const v=controls(el,[{id:"th",label:"Slope angle θ",min:0,max:60,step:1,value:30,unit:"°"},{id:"m",label:"Mass",min:1,max:20,step:1,value:5,unit:" kg"},{id:"mu",label:"Coefficient of friction μ",min:0,max:1,step:.05,value:.3},{id:"F",label:"Pull up the slope",min:0,max:150,step:5,value:0,unit:" N"}],()=>{s=0;u=0;run=false;o.redraw();});const r=readout(el);let s=0,u=0,run=false;
buttons(el,[["▶ Release",()=>{s=0;u=0;run=true;},"coral"]]);
const phys=()=>{const g=9.8,t=rad(v.th),W=v.m*g,R=W*Math.cos(t),down=W*Math.sin(t),net=v.F-down,Fmax=v.mu*R;let a=0,fr=0;if(Math.abs(net)<=Fmax){fr=-net;a=0;}else{fr=-Math.sign(net)*Fmax;a=(net+fr)/v.m;}return{W,R,down,Fmax,fr,a};};
o.redraw=()=>{clear(o);const ctx=o.ctx;const t=rad(v.th);const L=Math.min(o.W*0.75,(o.H-95)/Math.max(.1,Math.sin(t))),x0=Math.max(40,(o.W-L*Math.cos(t))/2),y0=o.H-30;const top=[x0+L*Math.cos(t),y0-L*Math.sin(t)];poly(ctx,[[x0,y0],[x0+L*Math.cos(t),y0],top],"#e3efe9",C.g,2);
 const k=phys();const pos=Math.max(0.05,Math.min(0.9,0.5+s/20));const bx=x0+L*pos*Math.cos(t),by=y0-L*pos*Math.sin(t);ctx.save();ctx.translate(bx,by);ctx.rotate(-t);ctx.fillStyle=C.coral;ctx.fillRect(-22,-36,44,36);ctx.restore();
 const cxp=bx-18*Math.sin(t),cyp=by-18*Math.cos(t),sc=110/Math.max(k.W,v.F,1)/0.6;const ux=[Math.cos(t),-Math.sin(t)],nx=[-Math.sin(t),-Math.cos(t)];
 arrow(ctx,cxp,cyp,cxp,cyp+k.W*sc*0.6,C.g);text(ctx,`mg = ${r3(k.W)} N`,cxp+6,cyp+k.W*sc*0.6,C.g,"left","12px Inter");
 arrow(ctx,cxp,cyp,cxp+nx[0]*k.R*sc*0.6,cyp+nx[1]*k.R*sc*0.6,C.blue);text(ctx,`R = ${r3(k.R)} N`,cxp+nx[0]*k.R*sc*0.6-4,cyp+nx[1]*k.R*sc*0.6-6,C.blue,"right","12px Inter");
 if(Math.abs(k.fr)>0.01){const d=Math.sign(k.fr);arrow(ctx,cxp,cyp,cxp+ux[0]*d*Math.abs(k.fr)*sc*0.6,cyp+ux[1]*d*Math.abs(k.fr)*sc*0.6,C.purple);text(ctx,`F = ${r3(Math.abs(k.fr))} N`,cxp+ux[0]*d*Math.abs(k.fr)*sc*0.6,cyp+ux[1]*d*Math.abs(k.fr)*sc*0.6-6,C.purple,"center","12px Inter");}
 if(v.F>0)arrow(ctx,cxp,cyp,cxp+ux[0]*v.F*sc*0.6,cyp+ux[1]*v.F*sc*0.6,C.coralD);
 r.innerText=`Resolve perpendicular: R = mg cos θ = ${r3(k.R)} N. Down the slope: mg sin θ = ${r3(k.down)} N. Max friction μR = ${r3(k.Fmax)} N\n${k.a===0?`Friction needed = ${r3(Math.abs(k.fr))} N ≤ μR: stays in equilibrium (limiting if equal).`:`Friction is limiting (${r3(k.Fmax)} N). a = resultant/m = ${r3(Math.abs(k.a))} m/s² ${k.a>0?"up":"down"} the slope.`}`;};
loop(o,dt=>{if(run){const k=phys();u+=k.a*dt;s+=u*dt;if(Math.abs(s)>12)run=false;o.redraw();}});o.redraw();}};

/* Moments on a beam */
A.moments={title:"Moments: beam on two supports",help:"Drag the loads along the beam. Taking moments about one support gives the reaction at the other. If a reaction goes negative, the beam tips.",
init(el){const o=canvas(el,280);const v=controls(el,[{id:"W",label:"Beam weight (uniform)",min:0,max:300,step:10,value:100,unit:" N"},{id:"w1",label:"Load 1",min:0,max:400,step:10,value:200,unit:" N"},{id:"w2",label:"Load 2",min:0,max:400,step:10,value:80,unit:" N"},{id:"s1",label:"Support C at",min:0,max:4,step:.5,value:1,unit:" m"},{id:"s2",label:"Support D at",min:6,max:10,step:.5,value:8,unit:" m"}],()=>o.redraw());const r=readout(el);const L=[3,9];
const X=x=>40+(o.W-80)*x/10;
o.redraw=()=>{clear(o);const ctx=o.ctx;const {W,w1,w2,s1,s2}=v;const y=o.H/2;const mom=W*(5-s1)+w1*(L[0]-s1)+w2*(L[1]-s1);const RD=mom/(s2-s1),RC=W+w1+w2-RD;
 ctx.fillStyle=RC<0||RD<0?"#ffd2c9":"#d3e9e0";ctx.fillRect(X(0),y-8,X(10)-X(0),16);ctx.strokeStyle=C.g;ctx.lineWidth=2;ctx.strokeRect(X(0),y-8,X(10)-X(0),16);
 [[s1,"C",RC],[s2,"D",RD]].forEach(([s,l,R])=>{poly(ctx,[[X(s),y+8],[X(s)-12,y+30],[X(s)+12,y+30]],C.g3,C.g);text(ctx,l,X(s),y+46,C.ink,"center",B);arrow(ctx,X(s),y+60,X(s),y+12,R<0?C.coralD:C.blue);text(ctx,`${r3(R)} N`,X(s)+14,y+62,R<0?C.coralD:C.blue,"left",B);});
 arrow(ctx,X(5),y-8,X(5),y+40*(W>0),C.muted);if(W)text(ctx,`${W} N`,X(5)+4,y-14,C.muted,"left","12px Inter");
 [[L[0],w1,C.coral],[L[1],w2,C.purple]].forEach(([x,w,c])=>{ctx.fillStyle=c;ctx.fillRect(X(x)-14,y-36,28,28);text(ctx,`${w} N`,X(x),y-44,c,"center",B);});
 for(let i=0;i<=10;i++)text(ctx,i+"m",X(i),o.H-8,C.muted,"center","11px Inter");
 r.innerText=`Moments about C: R_D × ${s2-s1} = ${W}×${r3(5-s1)} + ${w1}×${r3(L[0]-s1)} + ${w2}×${r3(L[1]-s1)} → R_D = ${r3(RD)} N\nResolving vertically: R_C = ${W+w1+w2} − ${r3(RD)} = ${r3(RC)} N${RC<0||RD<0?"   ⚠ Negative reaction: the beam would tip.":""}`;};
drag(o,()=>[[X(L[0]),o.H/2-22],[X(L[1]),o.H/2-22]],(i,x)=>{L[i]=Math.max(0,Math.min(10,Math.round((x-40)/(o.W-80)*20)/2));},22);o.redraw();}};
})();
