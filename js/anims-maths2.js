/* GCSE Maths animations, part 2: geometry, probability, statistics */
(function(){
const {C,canvas,controls,readout,buttons,loop,plot,clear,r2,r3,text,arrow,drag,poly,line,dot,arc,gcd,frac}=KIT;
const A=window.ANIMS;
const B="600 14px Inter, sans-serif", BIG="700 18px Inter, sans-serif";
const deg=r=>r*180/Math.PI, rad=d=>d*Math.PI/180;
const angAt=(p,q,s)=>{let d=Math.abs(Math.atan2(p[1]-q[1],p[0]-q[0])-Math.atan2(s[1]-q[1],s[0]-q[0]));d=deg(d);return d>180?360-d:d;};
function markAngle(ctx,q,p,s,col,lab,r=26){const a1=Math.atan2(p[1]-q[1],p[0]-q[0]),a2=Math.atan2(s[1]-q[1],s[0]-q[0]);let d=a2-a1;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;
 ctx.beginPath();ctx.moveTo(q[0],q[1]);ctx.arc(q[0],q[1],r,a1,a1+d,d<0);ctx.closePath();ctx.fillStyle=col;ctx.globalAlpha=.3;ctx.fill();ctx.globalAlpha=1;
 if(lab){const m=a1+d/2;text(ctx,lab,q[0]+(r+16)*Math.cos(m),q[1]+(r+16)*Math.sin(m)+5,C.ink,"center","700 13px Inter");}}
function rightMark(ctx,q,p,s,col=C.g){const u=[p[0]-q[0],p[1]-q[1]],w=[s[0]-q[0],s[1]-q[1]];const lu=Math.hypot(...u),lw=Math.hypot(...w),k=12;const a=[q[0]+u[0]/lu*k,q[1]+u[1]/lu*k],b=[q[0]+w[0]/lw*k,q[1]+w[1]/lw*k];ctx.strokeStyle=col;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(a[0]+b[0]-q[0],a[1]+b[1]-q[1]);ctx.lineTo(...b);ctx.stroke();}

/* Parallel lines */
A.parallel={title:"Angles in parallel lines",help:"Drag the slider to tilt the transversal. Pick a pair of angles to see the rule.",
init(el){const o=canvas(el,300);const v=controls(el,[{id:"a",label:"Angle",min:20,max:160,step:1,value:65,unit:"°"},{id:"p",label:"Pair",options:[["alt","Alternate (Z): equal"],["cor","Corresponding (F): equal"],["co","Co-interior (C): add to 180°"],["vert","Vertically opposite: equal"]],value:"alt"}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const ctx=o.ctx;const y1=100,y2=210,cx=o.W/2,a=rad(v.a);const dx=Math.cos(a)/Math.sin(a);
 line(ctx,30,y1,o.W-30,y1,C.g,2.5);line(ctx,30,y2,o.W-30,y2,C.g,2.5);[y1,y2].forEach(y=>{arrow(ctx,o.W-70,y,o.W-56,y,C.g);});
 const P1=[cx-(y1-o.H/2)*dx,y1],P2=[cx-(y2-o.H/2)*dx,y2];const ext=t=>[P1[0]+(P2[0]-P1[0])*t,P1[1]+(P2[1]-P1[1])*t];line(ctx,...ext(-0.8),...ext(1.8),C.ink,2);
 const R=[1e3,0],L=[-1e3,0],up=P=>[P[0]-(P2[0]-P1[0]),P[1]-(P2[1]-P1[1])],dn=P=>[P[0]+(P2[0]-P1[0]),P[1]+(P2[1]-P1[1])];const add=(P,d)=>[P[0]+d[0],P[1]];
 const ang=v.a,other=180-ang;let m=[];
 if(v.p==="alt"){m=[[P1,add(P1,R),dn(P1),ang],[P2,add(P2,L),up(P2),ang]];}
 if(v.p==="cor"){m=[[P1,add(P1,R),up(P1),other],[P2,add(P2,R),up(P2),other]];}
 if(v.p==="co"){m=[[P1,add(P1,R),dn(P1),ang],[P2,add(P2,R),up(P2),other]];}
 if(v.p==="vert"){m=[[P1,add(P1,R),up(P1),other],[P1,add(P1,L),dn(P1),other]];}
 const vals=m.map(([q,p,s])=>r3(angAt(p,q,s)));m.forEach(([q,p,s],i)=>markAngle(ctx,q,p,s,i?C.blue:C.coral,vals[i]+"°",30));
 const [x1,x2]=vals;
 const txt={alt:`Alternate angles are equal: both ${x1}°.`,cor:`Corresponding angles are equal: both ${x1}°.`,co:`Co-interior angles add to 180°: ${x1}° + ${x2}° = ${r3(x1+x2)}°.`,vert:`Vertically opposite angles are equal: both ${x1}°.`}[v.p];
 r.innerText=txt+"\nIn the exam, give the reason in full words, e.g. 'alternate angles are equal'.";};o.redraw();}};

/* Polygons */
A.polygon={title:"Interior & exterior angles of polygons",help:"Walk round the shape: at each corner you turn through the exterior angle. A full lap is always 360°.",
init(el){const o=canvas(el,300);const v=controls(el,[{id:"n",label:"Number of sides",min:3,max:12,step:1,value:6}],()=>{t=0;});const r=readout(el);let t=0;
o.redraw=()=>{clear(o);const ctx=o.ctx;const n=v.n;const R=Math.min(110,o.H/2-30),cx=o.W*0.38,cy=o.H/2;const P=[...Array(n)].map((_,i)=>[cx+R*Math.cos(-Math.PI/2+i*2*Math.PI/n),cy+R*Math.sin(-Math.PI/2+i*2*Math.PI/n)]);
 poly(ctx,P,"#e3efe9",C.g,2.5);const ext=360/n,int=180-ext;
 P.forEach((p,i)=>{const nx=P[(i+1)%n],pv=P[(i-1+n)%n];markAngle(ctx,p,pv,nx,C.g2,i===0?r3(int)+"°":"",18);const ex=[p[0]+(p[0]-pv[0])*0.5,p[1]+(p[1]-pv[1])*0.5];line(ctx,p[0],p[1],ex[0],ex[1],C.muted,1.2,[4,4]);markAngle(ctx,p,ex,nx,C.coral,i===0?r3(ext)+"°":"",22);});
 const k=Math.floor(t)%n,fr=t%1;const p=P[k],q=P[(k+1)%n];const wx=p[0]+(q[0]-p[0])*fr,wy=p[1]+(q[1]-p[1])*fr;dot(ctx,wx,wy,C.coralD,8);
 const turned=Math.min(360,Math.floor(t)*ext);text(ctx,`turned so far: ${r3(turned%360===0&&t>=n?360:turned)}°`,o.W*0.68,60,C.coralD,"left",B);
 r.innerText=`Exterior angle = 360° ÷ ${n} = ${r3(ext)}°   Interior angle = 180° − ${r3(ext)}° = ${r3(int)}°\nSum of interior angles = (${n} − 2) × 180° = ${(n-2)*180}°`;};
loop(o,dt=>{t+=dt*0.9;if(t>v.n+1)t=0;o.redraw();});}};

/* Area & volume */
A.shapes={title:"Area, volume & surface area",help:"Pick a shape and change its measurements. The formula updates with your numbers.",
init(el){const o=canvas(el,300);const v=controls(el,[{id:"s",label:"Shape",options:[["circ","Circle"],["sec","Sector & arc"],["trap","Trapezium"],["prism","Triangular prism"],["cyl","Cylinder"],["cone","Cone"],["sph","Sphere"],["pyr","Square-based pyramid"]],value:"cyl"},{id:"a",label:"r / a / base",min:1,max:10,step:.5,value:4,unit:" cm"},{id:"h",label:"h / length / b",min:1,max:12,step:.5,value:8,unit:" cm"},{id:"t",label:"Angle (sector)",min:10,max:350,step:5,value:120,unit:"°"}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const ctx=o.ctx;const {s,a,h,t}=v;const cx=o.W*0.35,cy=o.H/2+10,k=Math.min(16,(o.H-60)/(Math.max(a*2,h)+1));const pi=Math.PI;let txt="";
 const ell=(x,y,rx,ry,fill,dash)=>{ctx.beginPath();ctx.ellipse(x,y,rx,Math.max(ry,1),0,0,7);if(fill){ctx.fillStyle=fill;ctx.fill();}ctx.setLineDash(dash||[]);ctx.strokeStyle=C.g;ctx.lineWidth=2;ctx.stroke();ctx.setLineDash([]);};
 if(s==="circ"){ctx.fillStyle="#ffd9d1";ctx.beginPath();ctx.arc(cx,cy,a*k,0,7);ctx.fill();ctx.strokeStyle=C.g;ctx.lineWidth=2;ctx.stroke();line(ctx,cx,cy,cx+a*k,cy,C.coralD,2);text(ctx,"r = "+a,cx+a*k/2,cy-8,C.ink,"center",B);txt=`Area = πr² = π × ${a}² = ${r3(pi*a*a)} cm²\nCircumference = 2πr = ${r3(2*pi*a)} cm`;}
 if(s==="sec"){arc(ctx,cx,cy,a*k,-rad(t),0,C.g,2,"#ffd9d1");ctx.strokeStyle=C.coralD;ctx.lineWidth=4;ctx.beginPath();ctx.arc(cx,cy,a*k,0,-rad(t),true);ctx.stroke();text(ctx,t+"°",cx+20,cy-8,C.ink,"left",B);txt=`Sector area = (θ/360) × πr² = (${t}/360) × π × ${a}² = ${r3(t/360*pi*a*a)} cm²\nArc length = (θ/360) × 2πr = ${r3(t/360*2*pi*a)} cm (thick coral)`;}
 if(s==="trap"){const b=Math.max(1,h*0.6),H=a;poly(ctx,[[cx-h*k/2,cy+H*k/2],[cx+h*k/2,cy+H*k/2],[cx+b*k/2,cy-H*k/2],[cx-b*k/2,cy-H*k/2]],"#ffd9d1",C.g);text(ctx,"a = "+r2(b),cx,cy-H*k/2-8,C.ink,"center",B);text(ctx,"b = "+h,cx,cy+H*k/2+18,C.ink,"center",B);line(ctx,cx,cy-H*k/2,cx,cy+H*k/2,C.coralD,1.5,[4,4]);text(ctx,"h = "+H,cx+6,cy,C.coralD,"left",B);txt=`Area = ½(a + b)h = ½(${r2(b)} + ${h}) × ${H} = ${r3(0.5*(b+h)*H)} cm²`;}
 if(s==="prism"){const b=a,H=a*0.9,L=h,ox=L*k*0.45,oy=-L*k*0.3;const F=[[cx-b*k/2,cy+H*k/2],[cx+b*k/2,cy+H*k/2],[cx,cy-H*k/2]];const Bk=F.map(p=>[p[0]+ox,p[1]+oy]);poly(ctx,[F[1],Bk[1],Bk[2],F[2]],"#d3e9e0",C.g);poly(ctx,[F[2],Bk[2],Bk[0],F[0]],"#c3e0d5",C.g);poly(ctx,F,"#ffd9d1",C.g);text(ctx,"length "+L,cx+ox/2+b*k/2+10,cy+H*k/2+oy/2+10,C.ink,"left",B);txt=`Cross-section (triangle) = ½ × ${b} × ${r2(H)} = ${r3(0.5*b*H)} cm²\nVolume = cross-section × length = ${r3(0.5*b*H)} × ${L} = ${r3(0.5*b*H*L)} cm³`;}
 if(s==="cyl"){const rx=a*k,ry=a*k*0.3,H=h*k;ctx.fillStyle="#d3e9e0";ctx.fillRect(cx-rx,cy-H/2,2*rx,H);ell(cx,cy+H/2,rx,ry,"#d3e9e0");ctx.fillRect(cx-rx,cy-H/2,2*rx,H);line(ctx,cx-rx,cy-H/2,cx-rx,cy+H/2,C.g);line(ctx,cx+rx,cy-H/2,cx+rx,cy+H/2,C.g);ell(cx,cy-H/2,rx,ry,"#ffd9d1");line(ctx,cx,cy-H/2,cx+rx,cy-H/2,C.coralD,2);text(ctx,"r = "+a,cx+rx/2,cy-H/2-6,C.ink,"center",B);text(ctx,"h = "+h,cx+rx+8,cy,C.ink,"left",B);txt=`Volume = πr²h = π × ${a}² × ${h} = ${r3(pi*a*a*h)} cm³\nSurface area = 2πr² + 2πrh = ${r3(2*pi*a*a+2*pi*a*h)} cm²`;}
 if(s==="cone"){const rx=a*k,ry=a*k*0.3,H=h*k;ell(cx,cy+H/2,rx,ry,"#d3e9e0");poly(ctx,[[cx-rx,cy+H/2],[cx+rx,cy+H/2],[cx,cy-H/2]],"#ffd9d1",C.g);line(ctx,cx,cy-H/2,cx,cy+H/2,C.coralD,1.5,[4,4]);const l=Math.hypot(a,h);text(ctx,"h = "+h,cx+6,cy,C.coralD,"left",B);text(ctx,"l = "+r3(l),cx+rx/2+12,cy-6,C.ink,"left",B);txt=`Volume = ⅓πr²h = ⅓ × π × ${a}² × ${h} = ${r3(pi*a*a*h/3)} cm³\nSlant height l = √(r² + h²) = ${r3(l)}; curved surface = πrl = ${r3(pi*a*l)} cm²`;}
 if(s==="sph"){const g=ctx.createRadialGradient(cx-a*k/3,cy-a*k/3,4,cx,cy,a*k);g.addColorStop(0,"#ffe9e4");g.addColorStop(1,"#ff9f8e");ctx.fillStyle=g;ctx.beginPath();ctx.arc(cx,cy,a*k,0,7);ctx.fill();ell(cx,cy,a*k,a*k*0.25,null,[5,4]);line(ctx,cx,cy,cx+a*k,cy,C.g,2);text(ctx,"r = "+a,cx+a*k/2,cy-8,C.ink,"center",B);txt=`Volume = 4/3 πr³ = ${r3(4/3*pi*a**3)} cm³\nSurface area = 4πr² = ${r3(4*pi*a*a)} cm²`;}
 if(s==="pyr"){const b=a*k,H=h*k,dx=b*0.45,dy=-b*0.3;const base=[[cx-b/2,cy+H/2],[cx+b/2,cy+H/2],[cx+b/2+dx,cy+H/2+dy],[cx-b/2+dx,cy+H/2+dy]];const apex=[cx+dx/2,cy-H/2];poly(ctx,base,"#d3e9e0",C.g);poly(ctx,[base[0],base[1],apex],"#ffd9d1",C.g);poly(ctx,[base[1],base[2],apex],"#ffc4b8",C.g);txt=`Volume = ⅓ × base area × height = ⅓ × ${a}² × ${h} = ${r3(a*a*h/3)} cm³`;}
 r.innerText=txt;};o.redraw();}};

/* SOH CAH TOA */
A.sohcahtoa={title:"SOH CAH TOA",help:"Labels depend on which angle you use. Opposite is across from θ, adjacent is next to θ, hypotenuse is the longest side.",
init(el){const o=canvas(el,300);const v=controls(el,[{id:"t",label:"Angle θ",min:5,max:85,step:1,value:35,unit:"°"},{id:"H",label:"Hypotenuse",min:2,max:20,step:.5,value:10},{id:"f",label:"Ratio",options:[["sin","sin θ = O/H"],["cos","cos θ = A/H"],["tan","tan θ = O/A"]],value:"sin"}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const ctx=o.ctx;const th=rad(v.t),H=v.H,Oo=H*Math.sin(th),Aa=H*Math.cos(th);const s=Math.min((o.W*0.55)/Aa,(o.H-60)/Oo,30);
 const P=[40,o.H-30],Q=[40+Aa*s,o.H-30],R=[40+Aa*s,o.H-30-Oo*s];
 const hl={sin:["O","H"],cos:["A","H"],tan:["O","A"]}[v.f];const col=k=>hl.includes(k)?C.coralD:C.g3;
 line(ctx,...P,...Q,col("A"),hl.includes("A")?5:3);line(ctx,...Q,...R,col("O"),hl.includes("O")?5:3);line(ctx,...P,...R,col("H"),hl.includes("H")?5:3);
 rightMark(ctx,Q,P,R);markAngle(ctx,P,Q,R,C.blue,"θ",34);
 text(ctx,`A = ${r3(Aa)}`,(P[0]+Q[0])/2,P[1]+20,col("A"),"center",B);text(ctx,`O = ${r3(Oo)}`,Q[0]+8,(Q[1]+R[1])/2,col("O"),"left",B);text(ctx,`H = ${H}`,(P[0]+R[0])/2-30,(P[1]+R[1])/2-8,col("H"),"center",B);
 const val={sin:Oo/H,cos:Aa/H,tan:Oo/Aa}[v.f];const [x,y]=hl;const num={O:Oo,A:Aa,H}[x],den={O:Oo,A:Aa,H}[y];
 r.innerText=`${v.f} ${v.t}° = ${x}/${y} = ${r3(num)}/${r3(den)} = ${r3(val)}\nTo find a side: ${x} = ${v.f} θ × ${y}. To find θ: θ = ${v.f}⁻¹(${x}/${y}) = ${v.t}°`;};o.redraw();}};

/* Any triangle: sine rule, cosine rule, area */
A.anytriangle={title:"Sine rule, cosine rule & area of any triangle",help:"Drag the corners. a/sin A, b/sin B and c/sin C always match, and the cosine rule always holds.",
init(el){const o=canvas(el,320);const r=readout(el);const P=[[0.2,0.8],[0.75,0.85],[0.5,0.2]];
o.redraw=()=>{clear(o);const ctx=o.ctx;const pts=P.map(p=>[p[0]*o.W,p[1]*o.H]);const [Ap,Bp,Cp]=pts;
 poly(ctx,pts,"#e3efe9",C.g,2.5);const len=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1])/40;const a=len(Bp,Cp),b=len(Ap,Cp),c=len(Ap,Bp);
 const Aang=angAt(Bp,Ap,Cp),Bang=angAt(Ap,Bp,Cp),Cang=angAt(Ap,Cp,Bp);
 [[Ap,Bp,Cp,"A",Aang],[Bp,Ap,Cp,"B",Bang],[Cp,Ap,Bp,"C",Cang]].forEach(([q,p,s,L,an],i)=>{markAngle(ctx,q,p,s,[C.coral,C.blue,C.purple][i],r3(an)+"°",24);dot(ctx,q[0],q[1],C.g,7);const cx=(Ap[0]+Bp[0]+Cp[0])/3,cy=(Ap[1]+Bp[1]+Cp[1])/3;text(ctx,L,q[0]+(q[0]-cx)*0.18,q[1]+(q[1]-cy)*0.18+5,C.ink,"center","700 16px Inter");});
 const mid=(p,q,lab)=>text(ctx,lab,(p[0]+q[0])/2,(p[1]+q[1])/2-6,C.g,"center",B);mid(Bp,Cp,`a = ${r2(a)}`);mid(Ap,Cp,`b = ${r2(b)}`);mid(Ap,Bp,`c = ${r2(c)}`);
 const s=x=>Math.sin(rad(x));
 r.innerText=`Sine rule: a/sin A = ${r3(a/s(Aang))}, b/sin B = ${r3(b/s(Bang))}, c/sin C = ${r3(c/s(Cang))}\nCosine rule: a² = b² + c² − 2bc cos A → ${r3(a*a)} = ${r3(b*b+c*c-2*b*c*Math.cos(rad(Aang)))}\nArea = ½ab sin C = ${r3(0.5*a*b*s(Cang))}`;};
drag(o,()=>P.map(p=>[p[0]*o.W,p[1]*o.H]),(i,x,y)=>{P[i]=[Math.min(.97,Math.max(.03,x/o.W)),Math.min(.95,Math.max(.05,y/o.H))];});o.redraw();}};

/* All circle theorems */
const TH=[["centre","Angle at the centre is twice the angle at the circumference"],["semi","Angle in a semicircle is 90°"],["segment","Angles in the same segment are equal"],["cyclic","Opposite angles in a cyclic quadrilateral add to 180°"],["tanrad","A tangent meets a radius at 90°"],["twotan","Two tangents from a point are equal in length"],["altseg","Alternate segment theorem"],["chord","The perpendicular from the centre bisects a chord"]];
A.circletheorem={title:"Circle theorems: all eight",help:"Pick a theorem, then drag the coral points round the circle. The numbers update and the rule always holds.",
init(el){const o=canvas(el,360);const v=controls(el,[{id:"th",label:"Theorem",options:TH,value:"centre"}],()=>o.redraw());const r=readout(el);
const st={A:215,B:325,C:95,D:140,P:[0.85,0.5]};
const geo=()=>{const R=Math.min(130,o.H/2-30);return{R,cx:o.W*0.42,cy:o.H/2};};const pos=d=>{const {R,cx,cy}=geo();return[cx+R*Math.cos(rad(d)),cy-R*Math.sin(rad(d))];};
const active=()=>({centre:["A","B","C"],semi:["C"],segment:["A","B","C","D"],cyclic:["A","B","C","D"],tanrad:["A"],twotan:["P"],altseg:["A","B","C"],chord:["A","B"]})[v.th];
o.redraw=()=>{clear(o);const ctx=o.ctx;const {R,cx,cy}=geo();const O=[cx,cy];ctx.strokeStyle=C.g;ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(cx,cy,R,0,7);ctx.stroke();dot(ctx,cx,cy,C.g,4);text(ctx,"O",cx-14,cy+16,C.g,"center",B);
 const p=k=>pos(st[k]);let msg="";
 const tanLine=(pt,len=170)=>{const d=[pt[1]-cy,-(pt[0]-cx)];const l=Math.hypot(...d);line(ctx,pt[0]-d[0]/l*len,pt[1]-d[1]/l*len,pt[0]+d[0]/l*len,pt[1]+d[1]/l*len,C.blue,2.5);return d.map(x=>x/l);};
 if(v.th==="centre"){const a=p("A"),b=p("B"),c=p("C");line(ctx,...a,...O,C.blue);line(ctx,...O,...b,C.blue);line(ctx,...a,...c,C.coral);line(ctx,...c,...b,C.coral);
  const cen=angAt(a,O,b),cir=angAt(a,c,b);const sameSide=((st.C-st.A+360)%360)>((st.B-st.A+360)%360);const cenS=sameSide?cen:360-cen;markAngle(ctx,O,a,b,C.blue,r3(cenS)+"°",26);markAngle(ctx,c,a,b,C.coral,r3(cir)+"°",30);
  msg=`Centre ${r3(cenS)}° = 2 × circumference ${r3(cir)}°${sameSide?"":" (C is on the minor arc, so use the reflex angle at the centre)"}`;}
 if(v.th==="semi"){const a=pos(180),b=pos(0),c=p("C");line(ctx,...a,...b,C.blue,2.5);line(ctx,...a,...c,C.coral);line(ctx,...c,...b,C.coral);rightMark(ctx,c,a,b,C.coralD);msg=`AB is a diameter. Angle ACB = ${r3(angAt(a,c,b))}°, always 90°.`;}
 if(v.th==="segment"){const a=p("A"),b=p("B"),c=p("C"),d=p("D");line(ctx,...a,...b,C.g3,1.5);[[c,C.coral],[d,C.purple]].forEach(([q,col])=>{line(ctx,...a,...q,col);line(ctx,...q,...b,col);markAngle(ctx,q,a,b,col,r3(angAt(a,q,b))+"°",28);});
  const same=(((st.C-st.A+360)%360)>((st.B-st.A+360)%360))===(((st.D-st.A+360)%360)>((st.B-st.A+360)%360));msg=same?`Angle ACB = angle ADB = ${r3(angAt(a,c,b))}°: same segment (both on the same side of chord AB).`:"C and D are in different segments: drag them to the same side of AB.";}
 if(v.th==="cyclic"){const ks=["A","B","C","D"].sort((x,y)=>st[x]-st[y]);const q=ks.map(p);poly(ctx,q,"rgba(255,111,89,.12)",C.coral,2.5);const an=q.map((pt,i)=>angAt(q[(i+3)%4],pt,q[(i+1)%4]));q.forEach((pt,i)=>markAngle(ctx,pt,q[(i+3)%4],q[(i+1)%4],i%2?C.blue:C.coral,r3(an[i])+"°",24));msg=`Opposite pairs: ${r3(an[0])}° + ${r3(an[2])}° = ${r3(an[0]+an[2])}°, ${r3(an[1])}° + ${r3(an[3])}° = ${r3(an[1]+an[3])}°`;}
 if(v.th==="tanrad"){const a=p("A");line(ctx,...O,...a,C.coral,2.5);const d=tanLine(a);rightMark(ctx,a,O,[a[0]+d[0]*40,a[1]+d[1]*40],C.coralD);msg="The tangent (blue) touches the circle once and is perpendicular to the radius: 90°.";}
 if(v.th==="twotan"){const P=[st.P[0]*o.W,st.P[1]*o.H];const dx=P[0]-cx,dy=P[1]-cy,dd=Math.hypot(dx,dy);if(dd<=R+5){msg="Drag P outside the circle.";}else{const base=Math.atan2(dy,dx),off=Math.acos(R/dd);const T1=[cx+R*Math.cos(base+off),cy+R*Math.sin(base+off)],T2=[cx+R*Math.cos(base-off),cy+R*Math.sin(base-off)];line(ctx,...P,...T1,C.blue,2.5);line(ctx,...P,...T2,C.blue,2.5);line(ctx,...O,...T1,C.g3,1.5);line(ctx,...O,...T2,C.g3,1.5);line(ctx,...O,...P,C.muted,1,[4,4]);rightMark(ctx,T1,O,P);rightMark(ctx,T2,O,P);const L=Math.hypot(P[0]-T1[0],P[1]-T1[1])/40;msg=`PT₁ = PT₂ = ${r2(L)} units. The two triangles OT₁P and OT₂P are congruent (RHS).`;}dot(ctx,P[0],P[1],C.coralD,8);text(ctx,"P",P[0]+12,P[1]-8,C.ink,"left",B);}
 if(v.th==="altseg"){const a=p("A"),b=p("B"),c=p("C");const d=tanLine(a);line(ctx,...a,...b,C.g,2);line(ctx,...a,...c,C.coral);line(ctx,...b,...c,C.coral);const tp=[a[0]+d[0]*100,a[1]+d[1]*100],tm=[a[0]-d[0]*100,a[1]-d[1]*100];
  const t1=angAt(tp,a,b),t2=angAt(tm,a,b);const cAng=angAt(a,c,b);const useP=Math.abs(t1-cAng)<Math.abs(t2-cAng);markAngle(ctx,a,useP?tp:tm,b,C.blue,r3(useP?t1:t2)+"°",30);markAngle(ctx,c,a,b,C.coral,r3(cAng)+"°",28);msg=`Angle between tangent and chord AB = ${r3(useP?t1:t2)}° = angle in the alternate segment ACB = ${r3(cAng)}°`;}
 if(v.th==="chord"){const a=p("A"),b=p("B");line(ctx,...a,...b,C.coral,2.5);const M=[(a[0]+b[0])/2,(a[1]+b[1])/2];line(ctx,...O,...M,C.blue,2.5);rightMark(ctx,M,O,a,C.coralD);const h1=Math.hypot(a[0]-M[0],a[1]-M[1])/40;msg=`AM = MB = ${r2(h1)} units: the perpendicular from the centre cuts the chord in half.`;dot(ctx,M[0],M[1],C.blue,4);}
 active().forEach(k=>{if(k==="P")return;const q=p(k);dot(ctx,q[0],q[1],C.coralD,8);text(ctx,k,q[0]+(q[0]-cx)*0.14,q[1]+(q[1]-cy)*0.14+5,C.ink,"center","700 15px Inter");});
 r.innerText=`${TH.find(x=>x[0]===v.th)[1]}\n${msg}`;};
drag(o,()=>active().map(k=>k==="P"?[st.P[0]*o.W,st.P[1]*o.H]:pos(st[k])),(i,x,y)=>{const k=active()[i];if(k==="P"){st.P=[x/o.W,y/o.H];return;}const {cx,cy}=geo();st[k]=(deg(Math.atan2(cy-y,x-cx))+360)%360;},20);o.redraw();}};

/* Transformations on a grid */
A.transform2d={title:"Transformations: translate, reflect, rotate, enlarge",help:"Pick a transformation and set it up, then press Play to watch the shape move. The pale shape is the original.",
init(el){const o=canvas(el,340);const v=controls(el,[{id:"t",label:"Transformation",options:[["tr","Translation"],["re","Reflection"],["ro","Rotation"],["en","Enlargement"]],value:"ro"},{id:"vx",label:"Vector x / centre x",min:-6,max:6,step:1,value:0},{id:"vy",label:"Vector y / centre y",min:-6,max:6,step:1,value:0},{id:"ln",label:"Mirror line",options:[["x0","x = 0 (y-axis)"],["y0","y = 0 (x-axis)"],["yx","y = x"],["ymx","y = −x"],["x2","x = 2"],["ym1","y = −1"]],value:"yx"},{id:"ang",label:"Rotation",options:[["90","90° anticlockwise"],["-90","90° clockwise"],["180","180°"]],value:"90"},{id:"k",label:"Scale factor",min:-2,max:3,step:.5,value:2}],()=>{t=1;o.redraw();});const r=readout(el);let t=1,play=false;
buttons(el,[["▶ Play",()=>{t=0;play=true;},"coral"]]);
const S=[[1,1],[3,1],[3,2],[2,2],[2,4],[1,4]];
const map=([x,y])=>{const {vx,vy}=v;switch(v.t){case"tr":return[x+vx,y+vy];case"re":return{x0:[-x,y],y0:[x,-y],yx:[y,x],ymx:[-y,-x],x2:[4-x,y],ym1:[x,-2-y]}[v.ln];case"ro":{const a=rad(+v.ang),dx=x-vx,dy=y-vy;return[vx+dx*Math.cos(a)-dy*Math.sin(a),vy+dx*Math.sin(a)+dy*Math.cos(a)];}case"en":return[vx+v.k*(x-vx),vy+v.k*(y-vy)];}};
o.redraw=()=>{clear(o);const P=plot(o,-8,8,-6,6,24);P.axes("x","y",[1,1]);const ctx=o.ctx;const tt=Math.min(1,t);
 const toPx=s=>s.map(([x,y])=>[P.X(x),P.Y(y)]);poly(ctx,toPx(S),"rgba(27,107,88,.25)",C.g,2);
 let img;if(v.t==="ro"){const a=rad(+v.ang)*tt;img=S.map(([x,y])=>{const dx=x-v.vx,dy=y-v.vy;return[v.vx+dx*Math.cos(a)-dy*Math.sin(a),v.vy+dx*Math.sin(a)+dy*Math.cos(a)];});}else img=S.map(p=>{const q=map(p);return[p[0]+(q[0]-p[0])*tt,p[1]+(q[1]-p[1])*tt];});
 poly(ctx,toPx(img),"rgba(255,111,89,.45)",C.coralD,2.5);
 if(v.t==="re"){const L={x0:[[0,-6],[0,6]],y0:[[-8,0],[8,0]],yx:[[-6,-6],[6,6]],ymx:[[-6,6],[6,-6]],x2:[[2,-6],[2,6]],ym1:[[-8,-1],[8,-1]]}[v.ln];line(ctx,P.X(L[0][0]),P.Y(L[0][1]),P.X(L[1][0]),P.Y(L[1][1]),C.blue,2,[6,4]);}
 if(v.t==="ro"||v.t==="en"){P.dot(v.vx,v.vy,C.blue,5,`(${v.vx}, ${v.vy})`);if(v.t==="en"){S.forEach(p=>{const q=map(p);line(ctx,P.X(v.vx),P.Y(v.vy),P.X(q[0]),P.Y(q[1]),C.blue,1,[3,4]);});}}
 const d={tr:`Translation by the vector (${v.vx}, ${v.vy})`,re:`Reflection in the line ${v.ln==="x0"?"x = 0":v.ln==="y0"?"y = 0":v.ln==="yx"?"y = x":v.ln==="ymx"?"y = −x":v.ln==="x2"?"x = 2":"y = −1"}`,ro:`Rotation ${v.ang==="180"?"180°":v.ang==="90"?"90° anticlockwise":"90° clockwise"} about (${v.vx}, ${v.vy})`,en:`Enlargement, scale factor ${v.k}, centre (${v.vx}, ${v.vy})`}[v.t];
 r.innerText=d+`\nTo describe it fully you need: ${({tr:"the vector",re:"the equation of the mirror line",ro:"angle, direction and centre",en:"scale factor and centre"})[v.t]}.${v.t==="en"&&v.k<0?" A negative scale factor puts the image on the other side of the centre, upside down.":""}`;};
loop(o,dt=>{if(play){t+=dt*0.7;if(t>=1){t=1;play=false;}o.redraw();}});o.redraw();}};

/* Similar shapes */
A.similar={title:"Similar shapes: length, area & volume",help:"If lengths are multiplied by k, areas are multiplied by k² and volumes by k³. Count the small cubes to see it.",
init(el){const o=canvas(el,300);const v=controls(el,[{id:"k",label:"Scale factor k",min:1,max:4,step:1,value:2}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const ctx=o.ctx;const k=v.k,u=Math.min(26,(o.H-80)/(k*1.6+1.6));
 const cube=(x,y,n)=>{const dx=u*0.5,dy=-u*0.35;for(let i=0;i<n;i++)for(let j=n-1;j>=0;j--)for(let l=0;l<n;l++){const px=x+i*u+j*dx,py=y-l*u+j*dy;poly(ctx,[[px,py],[px+u,py],[px+u+dx,py+dy],[px+dx,py+dy]],"#ffc4b8",C.g,1);poly(ctx,[[px+u,py],[px+u,py+u],[px+u+dx,py+u+dy],[px+u+dx,py+dy]],"#e98c7a",C.g,1);poly(ctx,[[px,py],[px+u,py],[px+u,py+u],[px,py+u]],"#ff9f8e",C.g,1);}};
 cube(40,o.H-40-u,1);cube(40+u*3,o.H-40-u,k);
 text(ctx,"original",40,o.H-15,C.muted);text(ctx,`× ${k}`,40+u*3,o.H-15,C.muted);
 r.innerText=`Length scale factor: ${k}\nArea scale factor: ${k}² = ${k*k}   (each face has ${k*k} small squares)\nVolume scale factor: ${k}³ = ${k**3}   (${k**3} small cubes)`;};o.redraw();}};

/* Vectors */
A.vectors2d={title:"Vectors: adding, subtracting & scaling",help:"Drag the tips of a (coral) and b (blue). a + b goes tip-to-tail; ka stretches a.",
init(el){const o=canvas(el,330);const v=controls(el,[{id:"show",label:"Show",options:[["add","a + b"],["sub","a − b"],["k","ka"]],value:"add"},{id:"k",label:"k",min:-3,max:3,step:.5,value:2}],()=>o.redraw());const r=readout(el);const a=[3,2],b=[1,-3];let P;
o.redraw=()=>{clear(o);P=plot(o,-8,8,-6,6,24);P.axes("x","y",[1,1]);const ctx=o.ctx;const O=[P.X(0),P.Y(0)];const to=q=>[P.X(q[0]),P.Y(q[1])];
 arrow(ctx,...O,...to(a),C.coral);arrow(ctx,...O,...to(b),C.blue);let res,lab;
 if(v.show==="add"){res=[a[0]+b[0],a[1]+b[1]];arrow(ctx,...to(a),...to(res),C.blue);lab="a + b";}
 if(v.show==="sub"){res=[a[0]-b[0],a[1]-b[1]];arrow(ctx,...to(a),...to(res),"rgba(47,111,214,.6)");lab="a − b";}
 if(v.show==="k"){res=[a[0]*v.k,a[1]*v.k];lab=`${v.k}a`;}
 arrow(ctx,...O,...to(res),C.purple);text(ctx,lab,to(res)[0]+8,to(res)[1]-8,C.purple,"left",B);text(ctx,"a",to(a)[0]+8,to(a)[1]-6,C.coralD,"left",B);text(ctx,"b",to(b)[0]+8,to(b)[1]+14,C.blue,"left",B);
 dot(ctx,...to(a),C.coralD,7);dot(ctx,...to(b),C.blue,7);
 const col=q=>`(${r2(q[0])}, ${r2(q[1])})`;r.innerText=`a = ${col(a)}, b = ${col(b)}\n${lab} = ${col(res)}   |${lab}| = ${r3(Math.hypot(...res))}`;};
drag(o,()=>[[P.X(a[0]),P.Y(a[1])],[P.X(b[0]),P.Y(b[1])]],(i,x,y)=>{const w=[Math.round((x-P.X(0))/(P.X(1)-P.X(0))),Math.round((y-P.Y(0))/(P.Y(1)-P.Y(0)))];(i?b:a).splice(0,2,...w);});o.redraw();}};

/* Bearings */
A.bearings={title:"Bearings",help:"Bearings are measured clockwise from north and written with three figures. The back bearing differs by 180°.",
init(el){const o=canvas(el,320);const v=controls(el,[{id:"b",label:"Bearing of B from A",min:0,max:359,step:1,value:70,unit:"°"},{id:"d",label:"Distance",min:2,max:10,step:.5,value:6,unit:" km"}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const ctx=o.ctx;const k=Math.min(22,(o.H-60)/12);const Ap=[o.W*0.35,o.H/2+20];const t=rad(v.b);const Bp=[Ap[0]+v.d*k*Math.sin(t),Ap[1]-v.d*k*Math.cos(t)];
 [Ap,Bp].forEach((p,i)=>{arrow(ctx,p[0],p[1]+6,p[0],p[1]-70,i?C.blue:C.g);text(ctx,"N",p[0],p[1]-76,i?C.blue:C.g,"center",B);});
 line(ctx,...Ap,...Bp,C.ink,2);
 ctx.beginPath();ctx.moveTo(...Ap);ctx.arc(Ap[0],Ap[1],40,-Math.PI/2,-Math.PI/2+t);ctx.closePath();ctx.fillStyle="rgba(255,111,89,.3)";ctx.fill();
 const back=(v.b+180)%360;const bt=rad(back);ctx.beginPath();ctx.moveTo(...Bp);ctx.arc(Bp[0],Bp[1],32,-Math.PI/2,-Math.PI/2+bt);ctx.closePath();ctx.fillStyle="rgba(47,111,214,.25)";ctx.fill();
 dot(ctx,...Ap,C.g,7);dot(ctx,...Bp,C.blue,7);text(ctx,"A",Ap[0]-14,Ap[1]+18,C.ink,"center",BIG);text(ctx,"B",Bp[0]+14,Bp[1]+18,C.ink,"center",BIG);
 const p3=x=>String(Math.round(x)).padStart(3,"0");
 r.innerText=`Bearing of B from A = ${p3(v.b)}°   Bearing of A from B = ${p3(back)}° (${v.b<180?"add":"subtract"} 180°)\nB is ${r3(v.d*Math.sin(t))} km east and ${r3(v.d*Math.cos(t))} km north of A`;};o.redraw();}};

/* Probability simulator */
A.probsim={title:"Relative frequency: experiments vs theory",help:"Run trials. With more trials, the relative frequency settles down near the theoretical probability.",
init(el){const o=canvas(el,300);const v=controls(el,[{id:"e",label:"Experiment",options:[["coin","Coin: P(heads)"],["die","Dice: P(6)"],["bias","Biased spinner: P(red) = 0.3"]],value:"die"}],()=>reset());const r=readout(el);let hist=[],hits=0,n=0;
const p=()=>({coin:.5,die:1/6,bias:.3})[v.e];function reset(){hist=[];hits=0;n=0;o.redraw();}
function run(k){for(let i=0;i<k;i++){n++;if(Math.random()<p())hits++;hist.push(hits/n);}o.redraw();}
buttons(el,[["1 trial",()=>run(1)],["10 trials",()=>run(10)],["100 trials",()=>run(100),"coral"],["1000 trials",()=>run(1000)],["↺ Reset",reset]]);
o.redraw=()=>{clear(o);const P=plot(o,0,Math.max(50,n),0,1,40);P.axes("trials","relative freq.",[KIT.nice(Math.max(50,n)),.1]);P.fn(()=>p(),C.blue,2);const ctx=o.ctx;ctx.strokeStyle=C.coral;ctx.lineWidth=2;ctx.beginPath();hist.forEach((h,i)=>i?ctx.lineTo(P.X(i+1),P.Y(h)):ctx.moveTo(P.X(1),P.Y(h)));ctx.stroke();
 r.innerText=`Trials: ${n}   Successes: ${hits}   Relative frequency = ${n?r3(hits/n):"–"}   Theoretical = ${r3(p())}\nExpected successes = probability × trials = ${r3(p()*n)}`;};o.redraw();}};

/* Tree diagrams */
A.tree={title:"Tree diagrams (with & without replacement)",help:"Multiply along the branches; add the outcomes you want. Without replacement, the second set of fractions changes.",
init(el){const o=canvas(el,330);const v=controls(el,[{id:"r",label:"Red counters",min:1,max:9,step:1,value:5},{id:"b",label:"Blue counters",min:1,max:9,step:1,value:3},{id:"rep",label:"Replacement",options:[["no","Without replacement"],["yes","With replacement"]],value:"no"},{id:"ev",label:"Event",options:[["rr","Both red"],["same","Same colour"],["one","Exactly one red"],["atl","At least one red"]],value:"same"}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const ctx=o.ctx;const R=v.r,Bc=v.b,N=R+Bc,rep=v.rep==="yes";const x0=40,x1=o.W*0.3,x2=o.W*0.6,y=o.H/2;
 const fr=(a,b)=>`${a}/${b}`;const first=[["R",R,N],["B",Bc,N]];const outs=[];
 first.forEach(([c1,n1,d1],i)=>{const y1=y+(i?1:-1)*o.H*0.25;line(ctx,x0,y,x1,y1,C.g,2);text(ctx,fr(n1,d1),(x0+x1)/2,(y+y1)/2-8,C.ink,"center",B);dot(ctx,x1,y1,c1==="R"?C.coral:C.blue,9);
  const second=[["R",R-(rep||c1!=="R"?0:1)],["B",Bc-(rep||c1!=="B"?0:1)]];const d2=rep?N:N-1;
  second.forEach(([c2,n2],j)=>{const y2=y1+(j?1:-1)*o.H*0.11;line(ctx,x1,y1,x2,y2,C.g,2);text(ctx,fr(n2,d2),(x1+x2)/2,(y1+y2)/2-6,C.ink,"center","600 12px Inter");dot(ctx,x2,y2,c2==="R"?C.coral:C.blue,8);outs.push({k:c1+c2,p:n1/d1*n2/d2,t:`${n1}/${d1} × ${n2}/${d2}`,y:y2});});});
 const want={rr:k=>k==="RR",same:k=>k[0]===k[1],one:k=>k[0]!==k[1],atl:k=>k.includes("R")}[v.ev];let tot=0;
 outs.forEach(q=>{const w=want(q.k);if(w)tot+=q.p;text(ctx,`${q.k}: ${q.t} = ${r3(q.p)}`,x2+16,q.y+5,w?C.coralD:C.muted,"left",w?"700 13px Inter":"13px Inter");});
 r.innerText=`P(event) = sum of highlighted outcomes = ${r3(tot)}\n${rep?"With replacement: the second pick has the same fractions.":"Without replacement: one fewer counter, so the bottom drops to "+(N-1)+"."}`;};o.redraw();}};

/* Venn diagrams */
A.venn={title:"Venn diagrams & conditional probability",help:"Set how many are in each region, then pick an event. The shaded region and the fraction update.",
init(el){const o=canvas(el,300);const v=controls(el,[{id:"a",label:"Only A",min:0,max:30,step:1,value:12},{id:"ab",label:"A and B",min:0,max:30,step:1,value:8},{id:"b",label:"Only B",min:0,max:30,step:1,value:10},{id:"n",label:"Neither",min:0,max:30,step:1,value:5},{id:"ev",label:"Event",options:[["and","P(A ∩ B)"],["or","P(A ∪ B)"],["na","P(A′)"],["ab","P(A | B)"],["ba","P(B | A)"]],value:"ab"}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const ctx=o.ctx;const {a,ab,b,n}=v;const T=a+ab+b+n;const cx=o.W/2,cy=o.H/2,R=Math.min(95,o.H/2-25),d=R*0.6;
 ctx.strokeStyle=C.g;ctx.lineWidth=2;ctx.strokeRect(cx-R*2.4,cy-R-15,R*4.8,2*R+30);
 const inA=(x,y)=>Math.hypot(x-(cx-d),y-cy)<R,inB=(x,y)=>Math.hypot(x-(cx+d),y-cy)<R;
 const shade={and:(x,y)=>inA(x,y)&&inB(x,y),or:(x,y)=>inA(x,y)||inB(x,y),na:(x,y)=>!inA(x,y),ab:(x,y)=>inA(x,y)&&inB(x,y),ba:(x,y)=>inA(x,y)&&inB(x,y)}[v.ev];
 const cond={ab:inB,ba:inA}[v.ev];
 for(let x=cx-R*2.4;x<cx+R*2.4;x+=4)for(let y=cy-R-15;y<cy+R+15;y+=4){if(cond&&cond(x,y)&&!shade(x,y)){ctx.fillStyle="rgba(47,111,214,.12)";ctx.fillRect(x,y,4,4);}if(shade(x,y)){ctx.fillStyle="rgba(255,111,89,.4)";ctx.fillRect(x,y,4,4);}}
 ctx.strokeStyle=C.g;ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(cx-d,cy,R,0,7);ctx.stroke();ctx.beginPath();ctx.arc(cx+d,cy,R,0,7);ctx.stroke();
 text(ctx,String(a),cx-d-R*0.45,cy+6,C.ink,"center",BIG);text(ctx,String(ab),cx,cy+6,C.ink,"center",BIG);text(ctx,String(b),cx+d+R*0.45,cy+6,C.ink,"center",BIG);text(ctx,String(n),cx+R*2.1,cy+R,C.ink,"center",BIG);text(ctx,"A",cx-d-R*0.7,cy-R*0.75,C.g,"center",BIG);text(ctx,"B",cx+d+R*0.7,cy-R*0.75,C.g,"center",BIG);text(ctx,"ξ",cx-R*2.25,cy-R+4,C.g,"left",BIG);
 const res={and:[ab,T],or:[a+ab+b,T],na:[b+n,T],ab:[ab,ab+b],ba:[ab,a+ab]}[v.ev];
 r.innerText=`${({and:"P(A ∩ B)",or:"P(A ∪ B)",na:"P(A′)",ab:"P(A | B)",ba:"P(B | A)"})[v.ev]} = ${res[0]}/${res[1]}${res[1]?" = "+r3(res[0]/res[1]):""}\n${cond?"Conditional: only look inside the given circle (pale blue), so it becomes the denominator.":"Denominator is everyone: "+T+"."}`;};o.redraw();}};

/* Averages on a dot plot */
A.averages={title:"Mean, median, mode & range",help:"Drag any dot along the line. Watch how an outlier pulls the mean but barely moves the median.",
init(el){const o=canvas(el,250);const r=readout(el);let data=[3,5,5,6,8,9,12];
buttons(el,[["+ Add value",()=>{if(data.length<15){data.push(10);o.redraw();}}],["− Remove value",()=>{if(data.length>2){data.pop();o.redraw();}}]]);
const X=x=>40+(o.W-80)*x/20;
const positions=()=>{const cnt={};return data.map(x=>{const k=Math.round(x);cnt[k]=(cnt[k]||0)+1;return[X(x),o.H-70-(cnt[k]-1)*20];});};
o.redraw=()=>{clear(o);const ctx=o.ctx;line(ctx,30,o.H-58,o.W-30,o.H-58,C.g,2);for(let i=0;i<=20;i++){line(ctx,X(i),o.H-62,X(i),o.H-54,C.g,1.5);text(ctx,String(i),X(i),o.H-38,C.muted,"center","11px Inter");}
 positions().forEach(p=>dot(ctx,p[0],p[1],C.coral,8));
 const s=[...data].sort((a,b)=>a-b),n=s.length,mean=s.reduce((a,b)=>a+b,0)/n,med=n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2;const cnt={};s.forEach(x=>cnt[x]=(cnt[x]||0)+1);const mx=Math.max(...Object.values(cnt));const modes=Object.keys(cnt).filter(k=>cnt[k]===mx);
 [[mean,C.blue,"mean"],[med,C.purple,"median"]].forEach(([x,c,l],i)=>{line(ctx,X(x),20,X(x),o.H-58,c,2,[5,4]);text(ctx,`${l} ${r2(x)}`,X(x)+4,30+i*18,c,"left",B);});
 r.innerText=`Data: ${s.join(", ")}\nMean = ${s.reduce((a,b)=>a+b,0)} ÷ ${n} = ${r2(mean)}   Median = ${r2(med)}   Mode = ${mx>1?modes.join(", "):"none"}   Range = ${s[n-1]} − ${s[0]} = ${s[n-1]-s[0]}`;};
drag(o,positions,(i,x)=>{data[i]=Math.max(0,Math.min(20,Math.round((x-40)/(o.W-80)*20)));},14);o.redraw();}};

/* Scatter graphs */
A.scatter={title:"Scatter graphs & correlation",help:"Change the strength of correlation. The line of best fit follows the trend; don't use it far outside the data (extrapolation).",
init(el){const o=canvas(el,300);const v=controls(el,[{id:"r",label:"Correlation",min:-1,max:1,step:.05,value:.8},{id:"n",label:"Points",min:10,max:60,step:5,value:30}],()=>gen());const r=readout(el);let pts=[];
function gen(){pts=[];for(let i=0;i<v.n;i++){const x=Math.random()*10,z=(Math.random()+Math.random()+Math.random()-1.5)*2;const y=5+v.r*(x-5)+Math.sqrt(Math.max(0,1-v.r*v.r))*z*1.6;pts.push([x,Math.max(0,Math.min(10,y))]);}o.redraw();}
buttons(el,[["New data",gen]]);
o.redraw=()=>{clear(o);const P=plot(o,0,10,0,10);P.axes("x","y",[1,1]);pts.forEach(p=>P.dot(p[0],p[1],C.coral,5));const n=pts.length;const mx=pts.reduce((a,p)=>a+p[0],0)/n,my=pts.reduce((a,p)=>a+p[1],0)/n;let sxy=0,sxx=0,syy=0;pts.forEach(([x,y])=>{sxy+=(x-mx)*(y-my);sxx+=(x-mx)**2;syy+=(y-my)**2;});const m=sxy/sxx,c=my-m*mx,rr=sxy/Math.sqrt(sxx*syy);
 P.fn(x=>m*x+c,C.g,2.5);P.dot(mx,my,C.blue,6,"mean point");
 const word=Math.abs(rr)<0.2?"no":Math.abs(rr)<0.5?"weak":Math.abs(rr)<0.8?"moderate":"strong";r.innerText=`${word} ${Math.abs(rr)<0.2?"":rr>0?"positive ":"negative "}correlation (r = ${r2(rr)})\nLine of best fit: y = ${r2(m)}x + ${r2(c)}. It passes through the mean point. Correlation does not prove causation.`;};gen();}};

/* Cumulative frequency & box plot */
A.cumfreq={title:"Cumulative frequency & box plots",help:"Change the frequencies. Plot cumulative frequency at the upper end of each class, then read off the median and quartiles.",
init(el){const o=canvas(el,330);const cls=[[0,10],[10,20],[20,30],[30,40],[40,50],[50,60]];const v=controls(el,cls.map((c,i)=>({id:"f"+i,label:`${c[0]} < x ≤ ${c[1]}`,min:0,max:30,step:1,value:[4,9,16,12,6,3][i]})),()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const ctx=o.ctx;const f=cls.map((_,i)=>v["f"+i]);const cf=[];f.reduce((a,b,i)=>(cf[i]=a+b),0);const N=cf[cf.length-1]||1;
 const sub={ctx,W:o.W,H:o.H-60};const P=plot(sub,0,60,0,N*1.1,40);P.axes("x","cumulative frequency",[10,KIT.nice(N)]);const pts=[[0,0],...cls.map((c,i)=>[c[1],cf[i]])];
 ctx.strokeStyle=C.coral;ctx.lineWidth=2.5;ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(P.X(p[0]),P.Y(p[1])):ctx.moveTo(P.X(p[0]),P.Y(p[1])));ctx.stroke();pts.forEach(p=>P.dot(p[0],p[1],C.coralD,4));
 const inv=y=>{for(let i=1;i<pts.length;i++)if(pts[i][1]>=y){const [x0,y0]=pts[i-1],[x1,y1]=pts[i];return y1===y0?x1:x0+(x1-x0)*(y-y0)/(y1-y0);}return 60;};
 const q=[N/4,N/2,3*N/4].map(inv);[[N/4,q[0],"LQ"],[N/2,q[1],"median"],[3*N/4,q[2],"UQ"]].forEach(([y,x,l])=>{line(ctx,P.X(0),P.Y(y),P.X(x),P.Y(y),C.blue,1.5,[4,4]);line(ctx,P.X(x),P.Y(y),P.X(x),P.Y(0),C.blue,1.5,[4,4]);text(ctx,l,P.X(x)+3,P.Y(0)-6,C.blue,"left","11px Inter");});
 const by=o.H-30;const bx=x=>P.X(x);line(ctx,bx(0),by,bx(q[0]),by,C.g,2);line(ctx,bx(q[2]),by,bx(60),by,C.g,2);ctx.fillStyle="#e3efe9";ctx.fillRect(bx(q[0]),by-12,bx(q[2])-bx(q[0]),24);ctx.strokeStyle=C.g;ctx.strokeRect(bx(q[0]),by-12,bx(q[2])-bx(q[0]),24);line(ctx,bx(q[1]),by-12,bx(q[1]),by+12,C.coralD,3);line(ctx,bx(0),by-8,bx(0),by+8,C.g,2);line(ctx,bx(60),by-8,bx(60),by+8,C.g,2);
 r.innerText=`Total = ${N}. Read the median at ${N}/2 = ${r2(N/2)}, LQ at ${r2(N/4)}, UQ at ${r2(3*N/4)}\nMedian ≈ ${r2(q[1])}, LQ ≈ ${r2(q[0])}, UQ ≈ ${r2(q[2])}, IQR ≈ ${r2(q[2]-q[0])} (box plot below assumes min 0 and max 60)`;};o.redraw();}};

/* Histograms */
A.histogram={title:"Histograms with unequal class widths",help:"Bar height = frequency density = frequency ÷ class width. The AREA of each bar is the frequency.",
init(el){const o=canvas(el,310);const cls=[[0,10],[10,15],[15,20],[20,30],[30,50]];const v=controls(el,cls.map((c,i)=>({id:"f"+i,label:`${c[0]} < t ≤ ${c[1]}`,min:0,max:40,step:1,value:[8,12,15,18,10][i]})),()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const ctx=o.ctx;const fd=cls.map((c,i)=>v["f"+i]/(c[1]-c[0]));const top=Math.max(...fd,1)*1.2;const P=plot(o,0,52,0,top,46);P.axes("t","frequency density",[5,KIT.nice(top)]);
 cls.forEach((c,i)=>{ctx.fillStyle=i%2?"rgba(255,111,89,.6)":"rgba(255,111,89,.85)";ctx.fillRect(P.X(c[0]),P.Y(fd[i]),P.X(c[1])-P.X(c[0]),P.Y(0)-P.Y(fd[i]));ctx.strokeStyle=C.g;ctx.lineWidth=1.5;ctx.strokeRect(P.X(c[0]),P.Y(fd[i]),P.X(c[1])-P.X(c[0]),P.Y(0)-P.Y(fd[i]));text(ctx,`f=${v["f"+i]}`,(P.X(c[0])+P.X(c[1]))/2,P.Y(fd[i])-6,C.ink,"center","600 12px Inter");});
 r.innerText=cls.map((c,i)=>`${c[0]}–${c[1]}: width ${c[1]-c[0]}, FD = ${v["f"+i]} ÷ ${c[1]-c[0]} = ${r3(fd[i])}`).join("\n");};o.redraw();}};

/* Stratified sampling */
A.sampling={title:"Stratified sampling",help:"Each group is sampled in proportion to its size, so the sample looks like the population.",
init(el){const o=canvas(el,260);const v=controls(el,[{id:"a",label:"Year 10",min:10,max:200,step:10,value:120},{id:"b",label:"Year 11",min:10,max:200,step:10,value:80},{id:"c",label:"Year 12",min:10,max:200,step:10,value:50},{id:"s",label:"Sample size",min:5,max:60,step:1,value:25}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const ctx=o.ctx;const g=[v.a,v.b,v.c],N=g.reduce((x,y)=>x+y,0);const share=g.map(x=>x/N*v.s);const cols=[C.coral,C.blue,C.g2];
 let k=0;const per=Math.ceil(N/((o.W-40)/9));g.forEach((cnt,gi)=>{const pick=Math.round(share[gi]);for(let i=0;i<cnt;i+=5){const x=20+(k%Math.floor((o.W-40)/9))*9,y=20+Math.floor(k/Math.floor((o.W-40)/9))*9;ctx.globalAlpha=i<pick?1:.2;dot(ctx,x,y,cols[gi],3.5);k++;}});ctx.globalAlpha=1;
 g.forEach((x,i)=>text(ctx,`${["Year 10","Year 11","Year 12"][i]}: ${x}/${N} × ${v.s} = ${r2(share[i])} → ${Math.round(share[i])}`,20,o.H-70+i*22,cols[i],"left",B));
 r.innerText=`Population ${N}, sample ${v.s}. Each dot shows 5 people; the bright ones represent the sample.\nRounded total: ${share.map(Math.round).reduce((a,b)=>a+b,0)}. If rounding gives the wrong total, adjust the group closest to .5.`;};o.redraw();}};
})();
