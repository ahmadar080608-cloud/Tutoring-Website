/* Chemistry animations (GCSE + A-level) */
(function(){
const {C,canvas,controls,readout,buttons,loop,plot,clear,r2,r3,text,arrow,drag,poly,line,dot,arc}=KIT;
const A=window.ANIMS;const B="600 14px Inter, sans-serif",BIG="700 18px Inter, sans-serif",SM="12px Inter, sans-serif";
const rnd=(a,b)=>a+Math.random()*(b-a);

/* Rutherford gold foil */
A.goldfoil={title:"Rutherford's gold foil experiment",help:"Alpha particles are fired at gold atoms. Most pass straight through (atoms are mostly empty space); a few that pass close to the tiny positive nucleus are deflected or bounce back.",
init(el){const o=canvas(el,300);const v=controls(el,[{id:"model",label:"Model of the atom",options:[["nuc","Nuclear model (Rutherford)"],["plum","Plum pudding (Thomson)"]],value:"nuc"},{id:"rate",label:"Firing rate",min:1,max:10,step:1,value:5}],()=>{ps=[];stats={n:0,big:0,back:0};});const r=readout(el);let ps=[],stats={n:0,big:0,back:0},acc=0;
const nuclei=()=>{const out=[];for(let i=0;i<3;i++)for(let j=0;j<4;j++)out.push([o.W*0.55+i*48,40+j*70+(i%2)*35]);return out;};
o.redraw=()=>{clear(o);const ctx=o.ctx;ctx.fillStyle="rgba(240,180,60,.15)";ctx.fillRect(o.W*0.5,0,150,o.H);
 nuclei().forEach(([x,y])=>{if(v.model==="nuc"){dot(ctx,x,y,C.coralD,4);ctx.strokeStyle="rgba(0,0,0,.08)";ctx.beginPath();ctx.arc(x,y,22,0,7);ctx.stroke();}else{ctx.fillStyle="rgba(255,111,89,.15)";ctx.beginPath();ctx.arc(x,y,22,0,7);ctx.fill();for(let k=0;k<4;k++)dot(ctx,x+12*Math.cos(k*1.6),y+12*Math.sin(k*1.6),C.blue,2);}});
 ps.forEach(p=>{ctx.strokeStyle="rgba(47,111,214,.35)";ctx.lineWidth=1;ctx.beginPath();p.tr.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.stroke();dot(ctx,p.x,p.y,C.blue,3);});
 text(ctx,"α source",10,o.H/2-10,C.muted,"left",SM);text(ctx,"gold foil",o.W*0.5+4,14,C.muted,"left",SM);
 r.innerText=`Fired: ${stats.n}   Deflected > 10°: ${stats.big}   Bounced back: ${stats.back}\n${v.model==="nuc"?"Nearly all pass straight through; rare large deflections show a tiny, dense, positive nucleus.":"Plum pudding predicts only tiny deflections: spread-out charge can't turn an alpha particle back."}`;};
loop(o,dt=>{acc+=dt*v.rate*3;while(acc>1){acc--;ps.push({x:0,y:rnd(10,o.H-10),vx:260,vy:0,tr:[],done:false});stats.n++;}
 const N=nuclei();ps.forEach(p=>{for(let s=0;s<4;s++){if(v.model==="nuc"){N.forEach(([x,y])=>{const dx=p.x-x,dy=p.y-y,d2=dx*dx+dy*dy+4;const f=2.4e6/(d2*Math.sqrt(d2));p.vx+=f*dx*dt/4;p.vy+=f*dy*dt/4;});}p.x+=p.vx*dt/4;p.y+=p.vy*dt/4;}
  if(p.tr.length===0||Math.hypot(p.x-p.tr[p.tr.length-1][0],p.y-p.tr[p.tr.length-1][1])>6)p.tr.push([p.x,p.y]);
  if(!p.done&&(p.x>o.W||p.x<0||p.y<0||p.y>o.H)){p.done=true;const ang=Math.abs(Math.atan2(p.vy,p.vx))*180/Math.PI;if(ang>10)stats.big++;if(ang>90)stats.back++;}});
 ps=ps.filter(p=>!p.done).slice(-60);o.redraw();});}};

/* Alkali metals + halogens trends */
const G1=[["Li","Lithium",0.8,"fizzes steadily, moves on the surface"],["Na","Sodium",1.6,"melts into a ball, fizzes quickly, whizzes around"],["K","Potassium",3,"lilac flame, very fast, may crackle"],["Rb","Rubidium",5,"explodes"],["Cs","Caesium",7,"explodes violently"]];
A.alkali={title:"Group 1 metals in water",help:"Pick a metal. Reactivity increases down the group because the single outer electron is further from the nucleus and more shielded, so it's lost more easily.",
init(el){const o=canvas(el,280);const v=controls(el,[{id:"m",label:"Metal",options:G1.map((g,i)=>[String(i),`${g[1]} (${g[0]})`]),value:"1"}],()=>{bubbles=[];x=o.W*0.2;});const r=readout(el);let bubbles=[],x=0,t=0;
o.redraw=()=>{clear(o);const ctx=o.ctx;const g=G1[+v.m];const k=g[2];ctx.fillStyle="#d8ecf7";ctx.fillRect(20,o.H*0.35,o.W-40,o.H*0.6);ctx.strokeStyle=C.g;ctx.lineWidth=2;ctx.strokeRect(20,o.H*0.35,o.W-40,o.H*0.6);
 bubbles.forEach(b=>dot(ctx,b.x,b.y,"rgba(255,255,255,.9)",b.r));const sz=14-+v.m;const y=o.H*0.35-sz/2+Math.sin(t*8*k)*k;
 if(+v.m>=2&&Math.sin(t*3)>0){ctx.fillStyle=+v.m===2?"rgba(180,120,255,.5)":"rgba(255,140,60,.6)";ctx.beginPath();ctx.ellipse(x,y-sz,sz*1.2,sz*2+k*3,0,0,7);ctx.fill();}
 ctx.fillStyle="#bfc7c4";ctx.beginPath();ctx.arc(x,y,sz,0,7);ctx.fill();text(ctx,g[0],x,y+4,C.ink,"center","700 11px Inter");
 r.innerText=`${g[1]}: ${g[3]}.\n2${g[0]} + 2H₂O → 2${g[0]}OH + H₂ (an alkaline hydroxide solution and hydrogen gas).`;};
loop(o,dt=>{t+=dt;const k=G1[+v.m][2];x+=Math.sin(t*k*1.3)*k*30*dt;x=Math.max(40,Math.min(o.W-40,x));if(Math.random()<k*dt*8)bubbles.push({x:x+rnd(-8,8),y:o.H*0.35+6,r:rnd(1.5,3.5)});bubbles.forEach(b=>{b.y-=40*dt;b.x+=rnd(-8,8)*dt;});bubbles=bubbles.filter(b=>b.y>o.H*0.35-4);o.redraw();});x=200;}};

/* Periodic trends */
const TR={
 g1:{n:"Group 1",el:["Li","Na","K","Rb","Cs"],p:{"Atomic radius (pm)":[152,186,227,248,265],"Melting point (°C)":[181,98,63,39,28],"First IE (kJ/mol)":[520,496,419,403,376],"Reactivity (rank)":[1,2,3,4,5]}},
 g2:{n:"Group 2",el:["Be","Mg","Ca","Sr","Ba"],p:{"Atomic radius (pm)":[112,160,197,215,222],"First IE (kJ/mol)":[900,738,590,550,503],"Hydroxide solubility (rank)":[1,2,3,4,5],"Sulfate solubility (rank)":[5,4,3,2,1]}},
 g7:{n:"Group 7",el:["F","Cl","Br","I"],p:{"Boiling point (°C)":[-188,-34,59,184],"Electronegativity":[4.0,3.2,3.0,2.7],"Oxidising power (rank)":[4,3,2,1],"Atomic radius (pm)":[64,99,114,133]}},
 p3:{n:"Period 3",el:["Na","Mg","Al","Si","P","S","Cl","Ar"],p:{"Atomic radius (pm)":[186,160,143,118,110,104,99,71],"First IE (kJ/mol)":[496,738,578,787,1012,1000,1251,1521],"Melting point (°C)":[98,650,660,1414,44,115,-102,-189],"Electronegativity":[0.93,1.31,1.61,1.9,2.19,2.58,3.16,0]}}};
A.trends={title:"Periodic table trends",help:"Choose a group or period and a property. Explain each trend using nuclear charge, distance and shielding.",
init(el){const o=canvas(el,280);const v=controls(el,[{id:"g",label:"Group / period",options:Object.keys(TR).map(k=>[k,TR[k].n]),value:"g7"},{id:"p",label:"Property",options:[["0","1st property"],["1","2nd property"],["2","3rd property"],["3","4th property"]],value:"0"}],()=>o.redraw());const r=readout(el);
const why={"Atomic radius (pm)":"Down a group: more shells. Across a period: more protons pull the same shells in.","Melting point (°C)":"Depends on structure and bonding: metallic bonding weakens down group 1; across period 3 it peaks at Si (giant covalent).","First IE (kJ/mol)":"Down a group the outer electron is further out and more shielded, so it's easier to remove. Across a period, nuclear charge rises.","Boiling point (°C)":"Bigger molecules → stronger London forces → higher boiling point.","Electronegativity":"Smaller atoms with more nuclear charge attract bonding pairs more strongly.","Oxidising power (rank)":"Smaller halogens gain an electron more easily, so oxidising power falls down group 7.","Reactivity (rank)":"Outer electron lost more easily further down.","Hydroxide solubility (rank)":"Group 2 hydroxides get more soluble down the group.","Sulfate solubility (rank)":"Group 2 sulfates get less soluble down the group (BaSO₄ insoluble)."};
o.redraw=()=>{clear(o);const T=TR[v.g];const keys=Object.keys(T.p);const key=keys[+v.p]||keys[0];const d=T.p[key];const lo=Math.min(0,...d),hi=Math.max(...d);const ctx=o.ctx;const P=plot(o,-0.6,d.length-0.4,lo,hi*1.15||1,52);P.axes("",key,[1,KIT.nice(hi-lo||1)]);const w=(P.X(1)-P.X(0))*0.6;
 d.forEach((y,i)=>{ctx.fillStyle=C.coral;ctx.fillRect(P.X(i)-w/2,Math.min(P.Y(0),P.Y(y)),w,Math.abs(P.Y(y)-P.Y(0)));text(ctx,T.el[i],P.X(i),o.H-12,C.ink,"center",B);text(ctx,String(y),P.X(i),P.Y(y)+(y>=0?-6:14),C.muted,"center",SM);});
 r.innerText=`${T.n}: ${key}\n${why[key]||""}`;};o.redraw();}};

/* Ionic bonding: electron transfer */
const IONIC={NaCl:[["Na",11,1],["Cl",17,1]],MgO:[["Mg",12,1],["O",8,1]],CaCl2:[["Ca",20,1],["Cl",17,2]],Li2O:[["Li",3,2],["O",8,1]],MgCl2:[["Mg",12,1],["Cl",17,2]],Na2O:[["Na",11,2],["O",8,1]]};
const shells=Z=>{const s=[];let l=Z;[2,8,8,2].forEach(c=>{if(l>0){s.push(Math.min(c,l));l-=c;}});return s;};
function drawAtom(ctx,x,y,Z,lab,extra,removed,col,R=13){let sh=shells(Z);const outer=sh.length-1;
 if(removed>0){sh[outer]-=removed;if(sh[outer]<=0)sh.pop();}if(extra>0)sh[sh.length-1]+=extra;
 dot(ctx,x,y,col,R);text(ctx,lab,x,y+5,"#fff","center","700 12px Inter");
 sh.forEach((n,k)=>{const rr=R+12+k*13;ctx.strokeStyle="rgba(0,0,0,.18)";ctx.lineWidth=1;ctx.beginPath();ctx.arc(x,y,rr,0,7);ctx.stroke();for(let e=0;e<n;e++){const a=e*2*Math.PI/n-Math.PI/2;const isNew=extra>0&&k===sh.length-1&&e>=n-extra;text(ctx,isNew?"•":"×",x+rr*Math.cos(a),y+rr*Math.sin(a)+4,isNew?C.coralD:C.ink,"center",isNew?"700 18px Inter":"600 12px Inter");}});}
A.ionicbond={title:"Ionic bonding: electron transfer",help:"Press Transfer to move the metal's outer electrons to the non-metal. Both ions end with full outer shells, then attract each other.",
init(el){const o=canvas(el,300);const v=controls(el,[{id:"c",label:"Compound",options:Object.keys(IONIC).map(k=>[k,k.replace(/2/,"₂")]),value:"NaCl"}],()=>{t=0;run=false;});const r=readout(el);let t=0,run=false;
buttons(el,[["▶ Transfer",()=>{t=0;run=true;},"coral"]]);
o.redraw=()=>{clear(o);const ctx=o.ctx;const [[m,Zm,nm],[x,Zx,nx]]=IONIC[v.c];const lose=shells(Zm).slice(-1)[0],gain=8-shells(Zx).slice(-1)[0];const done=t>=1;
 const atoms=[];for(let i=0;i<nm;i++)atoms.push({lab:m,Z:Zm,metal:true});for(let i=0;i<nx;i++)atoms.push({lab:x,Z:Zx,metal:false});const gap=o.W/(atoms.length+1);
 atoms.forEach((a,i)=>{const cx=gap*(i+1),cy=o.H/2-10;if(a.metal)drawAtom(ctx,cx,cy,a.Z,a.lab,0,done?lose:0,C.blue);else drawAtom(ctx,cx,cy,a.Z,a.lab,done?gain:0,0,C.g2);
  if(done){ctx.strokeStyle="rgba(0,0,0,.35)";ctx.lineWidth=1.5;ctx.strokeRect(cx-58,cy-58,116,116);text(ctx,a.metal?`+${lose}`:`−${gain}`,cx+60,cy-50,a.metal?C.blue:C.g2,"left",BIG);}});
 if(run&&!done){const fx=gap,tx=gap*(nm+1);const px=fx+(tx-fx)*t;text(ctx,"•",px,o.H/2-60,C.coralD,"center","700 26px Inter");}
 const f=v.c.replace("2","₂");r.innerText=done?`${m} loses ${lose} electron${lose>1?"s":""} → ${m}${lose>1?lose:""}⁺; ${x} gains ${gain} → ${x}${gain>1?gain:""}⁻. Formula ${f}: charges balance (${nm} × +${lose} = ${nx} × ${gain}).\nThe oppositely charged ions attract strongly in all directions: a giant ionic lattice.`:"Metal atom (blue) has a few outer electrons; non-metal (green) is short of a full shell. Press Transfer.";};
loop(o,dt=>{if(run&&t<1){t+=dt*0.7;o.redraw();}});o.redraw();}};

/* Covalent bonding */
const COV={H2:{a:[["H",1,0,0]],b:[[0,1,1]],ex:[["H",1,60,0]],note:"single bond"},Cl2:{a:[["Cl",7,0,0],["Cl",7,80,0]],b:[[0,1,1]],note:"single bond; 3 lone pairs each"},H2O:{a:[["O",6,0,0],["H",1,-60,45],["H",1,60,45]],b:[[0,1,1],[0,2,1]],note:"2 bonding pairs, 2 lone pairs: bent shape"},NH3:{a:[["N",5,0,0],["H",1,-65,35],["H",1,65,35],["H",1,0,-70]],b:[[0,1,1],[0,2,1],[0,3,1]],note:"3 bonding pairs, 1 lone pair"},CH4:{a:[["C",4,0,0],["H",1,-70,0],["H",1,70,0],["H",1,0,-70],["H",1,0,70]],b:[[0,1,1],[0,2,1],[0,3,1],[0,4,1]],note:"4 single bonds"},O2:{a:[["O",6,0,0],["O",6,80,0]],b:[[0,1,2]],note:"double bond (2 shared pairs)"},CO2:{a:[["C",4,0,0],["O",6,-85,0],["O",6,85,0]],b:[[0,1,2],[0,2,2]],note:"two double bonds: linear"},N2:{a:[["N",5,0,0],["N",5,80,0]],b:[[0,1,3]],note:"triple bond"}};
COV.H2.a=[["H",1,-35,0],["H",1,35,0]];COV.Cl2.a=[["Cl",7,-40,0],["Cl",7,40,0]];COV.O2.a=[["O",6,-40,0],["O",6,40,0]];COV.N2.a=[["N",5,-40,0],["N",5,40,0]];
A.covalentbond={title:"Covalent bonding: dot-and-cross",help:"Overlapping circles show shared pairs. Each atom ends up with a full outer shell (2 for hydrogen, 8 for the rest). Dots and crosses show which atom each electron came from.",
init(el){const o=canvas(el,300);const v=controls(el,[{id:"m",label:"Molecule",options:Object.keys(COV).map(k=>[k,k.replace(/(\d)/g,m=>"₀₁₂₃₄₅"[m])]),value:"H2O"}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const ctx=o.ctx;const M=COV[v.m];const cx=o.W/2,cy=o.H/2;const R=44;
 M.a.forEach(([s,e,x,y],i)=>{ctx.strokeStyle=i===0?C.coral:C.blue;ctx.lineWidth=2;ctx.beginPath();ctx.arc(cx+x,cy+y,R,0,7);ctx.stroke();text(ctx,s,cx+x,cy+y+6,C.ink,"center","700 18px Inter");});
 const sharedBy=M.a.map(()=>0);M.b.forEach(([i,j,n])=>{sharedBy[i]+=n;sharedBy[j]+=n;const [,,x1,y1]=M.a[i],[,,x2,y2]=M.a[j];const mx=cx+(x1+x2)/2,my=cy+(y1+y2)/2;const dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy),px=-dy/L,py=dx/L;
  for(let k=0;k<n;k++){const off=(k-(n-1)/2)*9;text(ctx,"•",mx+px*off-dx/L*4,my+py*off-dy/L*4+5,C.coralD,"center","700 16px Inter");text(ctx,"×",mx+px*off+dx/L*4,my+py*off+dy/L*4+4,C.blue,"center","700 12px Inter");}});
 M.a.forEach(([s,e,x,y],i)=>{const lone=e-sharedBy[i];const nb=M.b.filter(b=>b[0]===i||b[1]===i).map(b=>{const j=b[0]===i?b[1]:b[0];return Math.atan2(M.a[j][3]-y,M.a[j][2]-x);});
  const free=[0,1,2,3,4,5,6,7].map(k=>k*Math.PI/4).filter(a=>nb.every(b=>Math.abs(Math.atan2(Math.sin(a-b),Math.cos(a-b)))>0.6));
  for(let k=0;k<lone;k++){const a=free[Math.floor(k/2)*2%Math.max(1,free.length)]||k;const off=(k%2?5:-5);const ex=cx+x+(R-8)*Math.cos(a)-Math.sin(a)*off,ey=cy+y+(R-8)*Math.sin(a)+Math.cos(a)*off;text(ctx,i===0?"•":"×",ex,ey+5,i===0?C.coralD:C.blue,"center",i===0?"700 16px Inter":"700 12px Inter");}});
 r.innerText=`${v.m}: ${M.note}.\nShared pairs sit in the overlap. Simple molecules: strong covalent bonds inside, weak forces between molecules → low melting/boiling points.`;};o.redraw();}};

/* Giant structures */
A.structures={title:"Giant structures: diamond, graphite, metals, ionic lattice",help:"Pick a structure. The bonding explains the properties: hardness, conductivity and melting point.",
init(el){const o=canvas(el,300);const v=controls(el,[{id:"s",label:"Structure",options:[["dia","Diamond"],["gra","Graphite"],["met","Metal (sea of electrons)"],["ion","Sodium chloride lattice"]],value:"gra"}],()=>{});const r=readout(el);let t=0;
const info={dia:"Each C makes 4 covalent bonds in a rigid 3D network: very hard, very high melting point, no free electrons so doesn't conduct.",gra:"Each C makes 3 bonds in hexagonal layers; the 4th electron is delocalised, so graphite conducts. Weak forces between layers let them slide (soft, slippery).",met:"Positive metal ions in a sea of delocalised electrons. Electrons move → conducts; layers slide → malleable.",ion:"Na⁺ and Cl⁻ alternate in a lattice held by strong electrostatic forces in all directions: high melting point; conducts only when molten or dissolved."};
o.redraw=()=>{clear(o);const ctx=o.ctx;const s=v.s;
 if(s==="gra"){for(let L=0;L<3;L++){const oy=60+L*80,ox=40+L*14+Math.sin(t+L)*4;for(let i=0;i<7;i++)for(let j=0;j<2;j++){const hx=ox+i*52+(j%2)*26,hy=oy+j*22;const pts=[...Array(6)].map((_,k)=>[hx+14*Math.cos(k*Math.PI/3),hy+14*Math.sin(k*Math.PI/3)*0.5]);poly(ctx,pts,null,C.g,1.5);pts.forEach(p=>dot(ctx,p[0],p[1],C.ink,2.5));}
  for(let k=0;k<6;k++){const ex=(t*60+k*70+L*30)%(o.W-80)+40;dot(ctx,ex,oy+10,C.coral,3);}}}
 if(s==="dia"){const pts=[];for(let i=0;i<6;i++)for(let j=0;j<4;j++)pts.push([60+i*70+(j%2)*35,50+j*60]);pts.forEach((p,i)=>pts.forEach((q,k)=>{if(k>i&&Math.hypot(p[0]-q[0],p[1]-q[1])<72)line(ctx,p[0],p[1],q[0],q[1],C.g3,2);}));pts.forEach(p=>dot(ctx,p[0],p[1],C.ink,6));}
 if(s==="met"){for(let i=0;i<8;i++)for(let j=0;j<4;j++){const x=50+i*60+Math.sin(t*3+i+j)*2,y=50+j*60;dot(ctx,x,y,"#b9c3d6",18);text(ctx,"+",x,y+6,C.ink,"center",BIG);}for(let k=0;k<40;k++){const x=((k*97+t*80*(k%3+1))%(o.W-40))+20,y=20+((k*53+Math.sin(t+k)*20)%(o.H-40));dot(ctx,x,y,C.coral,3);}}
 if(s==="ion"){for(let i=0;i<9;i++)for(let j=0;j<5;j++){const na=(i+j)%2===0;dot(ctx,40+i*55,40+j*55,na?C.blue:C.g2,na?12:18);text(ctx,na?"Na⁺":"Cl⁻",40+i*55,40+j*55+4,"#fff","center","700 10px Inter");}}
 r.innerText=info[s];};
loop(o,dt=>{t+=dt;o.redraw();});}};

/* Moles calculator */
const SUBS=[["H₂O",18],["CO₂",44],["NaCl",58.5],["CaCO₃",100],["O₂",32],["CH₄",16],["NaOH",40],["H₂SO₄",98]];
A.moles={title:"Moles, mass and particles",help:"moles = mass ÷ Mr, and 1 mole = 6.02 × 10²³ particles. Each dot below stands for 0.1 mol.",
init(el){const o=canvas(el,240);const v=controls(el,[{id:"s",label:"Substance",options:SUBS.map((x,i)=>[String(i),`${x[0]} (Mr ${x[1]})`]),value:"0"},{id:"m",label:"Mass (g)",min:1,max:200,step:1,value:36}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const ctx=o.ctx;const [n,M]=SUBS[+v.s];const mol=v.m/M;const dots=Math.min(200,Math.round(mol*10));
 for(let i=0;i<dots;i++)dot(ctx,30+(i%25)*22,30+Math.floor(i/25)*22,C.coral,7);
 text(ctx,`${v.m} g ÷ ${M} = ${r3(mol)} mol`,o.W-20,o.H-40,C.green||C.g,"right","700 20px Inter");text(ctx,`= ${(mol*6.02).toPrecision(3)} × 10²³ particles`,o.W-20,o.H-14,C.muted,"right",B);
 r.innerText=`moles = mass ÷ Mr = ${v.m} ÷ ${M} = ${r3(mol)} mol   (each dot = 0.1 mol)\nmass = moles × Mr, so 1 mol of ${n} weighs ${M} g.`;};o.redraw();}};

/* Limiting reactant */
A.limiting={title:"Limiting reactants",help:"Reactants combine in the ratio from the balanced equation. Whichever runs out first is limiting and decides how much product forms.",
init(el){const o=canvas(el,260);const v=controls(el,[{id:"rx",label:"Reaction",options:[["h2o","2H₂ + O₂ → 2H₂O"],["nh3","N₂ + 3H₂ → 2NH₃"],["mgo","2Mg + O₂ → 2MgO"]],value:"h2o"},{id:"a",label:"Molecules of reactant 1",min:1,max:12,step:1,value:6},{id:"b",label:"Molecules of reactant 2",min:1,max:12,step:1,value:5}],()=>o.redraw());const r=readout(el);
const RX={h2o:[["H₂",2],["O₂",1],["H₂O",2]],nh3:[["N₂",1],["H₂",3],["NH₃",2]],mgo:[["Mg",2],["O₂",1],["MgO",2]]};
o.redraw=()=>{clear(o);const ctx=o.ctx;const [[n1,c1],[n2,c2],[np,cp]]=RX[v.rx];const times=Math.min(Math.floor(v.a/c1),Math.floor(v.b/c2));const used1=times*c1,used2=times*c2,prod=times*cp;
 const row=(y,count,used,lab,col)=>{text(ctx,lab,14,y+5,C.ink,"left",B);for(let i=0;i<count;i++){ctx.globalAlpha=i<used?1:.35;dot(ctx,80+i*26,y,col,10);}ctx.globalAlpha=1;};
 row(50,v.a,used1,n1,C.blue);row(110,v.b,used2,n2,C.coral);arrow(ctx,80,150,80,175,C.muted);row(205,prod,prod,np,C.g2);
 const lim=v.a/c1<v.b/c2?n1:v.a/c1>v.b/c2?n2:"neither (exact ratio)";
 r.innerText=`Ratio ${c1} ${n1} : ${c2} ${n2}. The reaction can happen ${times} time${times===1?"":"s"} → ${prod} ${np}.\nLimiting: ${lim}. Left over (faded): ${v.a-used1} ${n1}, ${v.b-used2} ${n2}.`;};o.redraw();}};

/* Concentration */
A.concentration={title:"Concentration",help:"Concentration = amount of solute ÷ volume of solution. Same solute in less water → more concentrated.",
init(el){const o=canvas(el,260);const v=controls(el,[{id:"n",label:"Solute (mol)",min:0.05,max:1,step:0.05,value:0.25},{id:"V",label:"Volume (cm³)",min:50,max:1000,step:50,value:250}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const ctx=o.ctx;const h=(o.H-40)*v.V/1000;const bx=o.W/2-90;ctx.strokeStyle=C.g;ctx.lineWidth=2;ctx.strokeRect(bx,20,180,o.H-40);ctx.fillStyle="rgba(47,111,214,.18)";ctx.fillRect(bx+1,o.H-20-h,178,h);
 const k=Math.round(v.n*80);let seed=7;const rn=()=>{seed=(seed*9301+49297)%233280;return seed/233280;};for(let i=0;i<k;i++)dot(ctx,bx+8+rn()*164,o.H-24-rn()*(h-8),C.coral,3.5);
 const c=v.n/(v.V/1000);text(ctx,`${r3(c)} mol/dm³`,bx+200,o.H/2,C.coralD,"left","700 20px Inter");
 r.innerText=`c = n ÷ V = ${v.n} mol ÷ ${v.V/1000} dm³ = ${r3(c)} mol/dm³ (remember: cm³ ÷ 1000 = dm³)\nIn g/dm³: multiply by Mr.`;};o.redraw();}};

/* pH scale */
A.phscale={title:"The pH scale & indicators",help:"Each pH unit is a 10× change in H⁺ concentration. Slide the pH and see universal indicator, litmus and the H⁺ concentration.",
init(el){const o=canvas(el,230);const v=controls(el,[{id:"p",label:"pH",min:0,max:14,step:0.5,value:3}],()=>o.redraw());const r=readout(el);
const UI=["#e1261c","#ea4a1d","#f17a22","#f6a623","#f8cf2a","#e8e12c","#b7d93a","#6cc04a","#2f9e6a","#1f8b8f","#2267b1","#2a45a0","#40338f","#55298a","#5c1f78"];
o.redraw=()=>{clear(o);const ctx=o.ctx;const w=(o.W-40)/15;UI.forEach((c,i)=>{ctx.fillStyle=c;ctx.fillRect(20+i*w,30,w,40);text(ctx,String(i),20+i*w+w/2,90,C.ink,"center",SM);});
 const x=20+v.p*w+w/2;arrow(ctx,x,10,x,28,C.ink);const col=UI[Math.round(v.p)];ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(o.W/2-40,120);ctx.lineTo(o.W/2-40,200);ctx.quadraticCurveTo(o.W/2,225,o.W/2+40,200);ctx.lineTo(o.W/2+40,120);ctx.fill();ctx.strokeStyle=C.g;ctx.lineWidth=2;ctx.stroke();
 const kind=v.p<3?"strong acid":v.p<7?"weak acid":v.p===7?"neutral":v.p<=11?"weak alkali":"strong alkali";text(ctx,kind,o.W/2+60,170,C.ink,"left",BIG);
 r.innerText=`pH ${v.p}: ${kind}. [H⁺] = 10^−${v.p} = ${Math.pow(10,-v.p).toExponential(1)} mol/dm³\nLitmus: ${v.p<7?"red":v.p>7?"blue":"purple"} · Phenolphthalein: ${v.p>=8.3?"pink":"colourless"} · Methyl orange: ${v.p<3.1?"red":v.p>4.4?"yellow":"orange"}`;};o.redraw();}};

/* Displacement / reactivity */
const RS=[["K",0],["Na",1],["Ca",2],["Mg",3],["Al",4],["Zn",5],["Fe",6],["Pb",7],["Cu",8],["Ag",9]];
A.displace={title:"Reactivity series & displacement",help:"Drop a metal into a solution of another metal's salt. A more reactive metal pushes the less reactive one out.",
init(el){const o=canvas(el,250);const v=controls(el,[{id:"m",label:"Metal added",options:[["Mg","Magnesium"],["Zn","Zinc"],["Fe","Iron"],["Cu","Copper"],["Ag","Silver"]],value:"Zn"},{id:"s",label:"Salt solution",options:[["Cu","Copper sulfate (blue)"],["Fe","Iron(II) sulfate (pale green)"],["Mg","Magnesium sulfate"],["Ag","Silver nitrate"],["Zn","Zinc sulfate"]],value:"Cu"}],()=>{t=0;});const r=readout(el);let t=0;
const rank=e=>RS.find(x=>x[0]===e)[1];const col={Cu:"#5aa9e6",Fe:"#b9d9a5",Mg:"#eef3f5",Ag:"#eef3f5",Zn:"#eef3f5"};
o.redraw=()=>{clear(o);const ctx=o.ctx;const yes=rank(v.m)<rank(v.s)&&v.m!==v.s;const p=Math.min(1,t/3);
 ctx.fillStyle=yes?`rgba(220,230,235,${p})`:col[v.s];ctx.fillRect(o.W/2-80,60,160,o.H-80);if(yes){ctx.globalAlpha=1-p;ctx.fillStyle=col[v.s];ctx.fillRect(o.W/2-80,60,160,o.H-80);ctx.globalAlpha=1;}
 ctx.strokeStyle=C.g;ctx.lineWidth=2;ctx.strokeRect(o.W/2-80,40,160,o.H-60);ctx.fillStyle="#9aa3a8";ctx.fillRect(o.W/2-12,20,24,o.H-70);
 if(yes){ctx.fillStyle={Cu:"#b8673a",Fe:"#5b5f63",Ag:"#d9dde0",Zn:"#9aa3a8",Mg:"#ccc"}[v.s];for(let i=0;i<Math.round(p*30);i++)ctx.fillRect(o.W/2-14+(i%3)*10,70+(i*13)%(o.H-110),6,5);}
 r.innerText=yes?`${v.m} is more reactive than ${v.s}: it displaces it. ${v.m} + ${v.s} salt → ${v.m} salt + ${v.s}\nIonic: ${v.m} + ${v.s}ⁿ⁺ → ${v.m}ⁿ⁺ + ${v.s} (${v.m} is oxidised, ${v.s} ions are reduced).`:`No reaction: ${v.m} is ${v.m===v.s?"the same metal":"less reactive than "+v.s}.\nOrder: ${RS.map(x=>x[0]).join(" > ")}`;};
loop(o,dt=>{t+=dt;o.redraw();});}};

/* Electrolysis */
const EL={nacl_l:["Molten sodium chloride",["Na⁺"],["Cl⁻"],"sodium","chlorine"],brine:["Sodium chloride solution (brine)",["Na⁺","H⁺"],["Cl⁻","OH⁻"],"hydrogen","chlorine"],cuso4:["Copper sulfate solution",["Cu²⁺","H⁺"],["SO₄²⁻","OH⁻"],"copper","oxygen"],h2so4:["Dilute sulfuric acid",["H⁺"],["SO₄²⁻","OH⁻"],"hydrogen","oxygen"],kbr:["Potassium bromide solution",["K⁺","H⁺"],["Br⁻","OH⁻"],"hydrogen","bromine"]};
A.electrolysis={title:"Electrolysis",help:"Positive ions move to the cathode (−) and gain electrons; negative ions move to the anode (+) and lose electrons. PANIC: Positive Anode, Negative Is Cathode.",
init(el){const o=canvas(el,280);const v=controls(el,[{id:"e",label:"Electrolyte",options:Object.keys(EL).map(k=>[k,EL[k][0]]),value:"brine"}],()=>reset());const r=readout(el);let ions=[],bub=[];
function reset(){ions=[];const E=EL[v.e];for(let i=0;i<24;i++){const pos=i%2===0;const lab=pos?E[1][Math.floor(i/2)%E[1].length]:E[2][Math.floor(i/2)%E[2].length];ions.push({x:rnd(120,o.W-120),y:rnd(90,o.H-30),pos,lab});}bub=[];}
o.redraw=()=>{clear(o);const ctx=o.ctx;const E=EL[v.e];ctx.fillStyle="rgba(47,111,214,.08)";ctx.fillRect(60,70,o.W-120,o.H-80);ctx.strokeStyle=C.g;ctx.lineWidth=2;ctx.strokeRect(60,70,o.W-120,o.H-80);
 ctx.fillStyle="#555";ctx.fillRect(90,40,16,o.H-60);ctx.fillRect(o.W-106,40,16,o.H-60);text(ctx,"− cathode",98,30,C.blue,"center",B);text(ctx,"+ anode",o.W-98,30,C.coralD,"center",B);
 ions.forEach(i=>{dot(ctx,i.x,i.y,i.pos?C.blue:C.coral,11);text(ctx,i.lab,i.x,i.y+4,"#fff","center","700 9px Inter");});bub.forEach(b=>dot(ctx,b.x,b.y,"rgba(255,255,255,.9)",b.r));
 text(ctx,E[3],98,o.H-14,C.blue,"center",B);text(ctx,E[4],o.W-98,o.H-14,C.coralD,"center",B);
 r.innerText=`${E[0]}: cathode → ${E[3]}, anode → ${E[4]}.\n${v.e==="nacl_l"?"Molten: only Na⁺ and Cl⁻, so you get the metal and the halogen.":"In solution, H⁺ and OH⁻ from water compete. The metal forms only if it's less reactive than hydrogen; a halogen forms if a halide is present, otherwise oxygen."}`;};
loop(o,dt=>{ions.forEach(i=>{const tx=i.pos?115:o.W-115;i.x+=(tx-i.x)*dt*0.4+rnd(-20,20)*dt;i.y+=rnd(-20,20)*dt;i.y=Math.max(85,Math.min(o.H-20,i.y));if(Math.abs(i.x-tx)<12){i.x=rnd(150,o.W-150);if(Math.random()<.6)bub.push({x:i.pos?98+rnd(-12,12):o.W-98+rnd(-12,12),y:o.H-30,r:rnd(2,4)});}});bub.forEach(b=>b.y-=50*dt);bub=bub.filter(b=>b.y>70);o.redraw();});reset();}};

/* Energy profile diagrams */
A.energyprofile={title:"Reaction profiles: exothermic, endothermic & catalysts",help:"The hump is the activation energy. ΔH is the difference between reactants and products. A catalyst lowers the hump but doesn't change ΔH.",
init(el){const o=canvas(el,300);const v=controls(el,[{id:"dh",label:"ΔH (kJ/mol)",min:-300,max:300,step:10,value:-150},{id:"ea",label:"Activation energy (kJ/mol)",min:20,max:300,step:10,value:120},{id:"cat",label:"Catalyst",options:[["0","No"],["1","Yes"]],value:"0"}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const ctx=o.ctx;const {dh,ea}=v;const base=0,prod=dh,top=Math.max(base,prod)+ea;const top2=Math.max(base,prod)+ea*0.5;const lo=Math.min(base,prod)-40,hi=top+60;const P=plot(o,0,10,lo,hi,50);const ctx2=o.ctx;
 const curve=(pk,col,w,dash)=>{ctx2.setLineDash(dash||[]);ctx2.strokeStyle=col;ctx2.lineWidth=w;ctx2.beginPath();for(let i=0;i<=200;i++){const x=i/20;let y;if(x<2)y=base;else if(x>8)y=prod;else{const s=(x-2)/6;y=base+(prod-base)*s+(pk-(base+prod)/2)*Math.sin(Math.PI*s)*1.0;} i?ctx2.lineTo(P.X(x),P.Y(y)):ctx2.moveTo(P.X(x),P.Y(y));}ctx2.stroke();ctx2.setLineDash([]);};
 line(ctx,P.X(0),P.Y(lo),P.X(0),P.Y(hi),C.g,1.5);line(ctx,P.X(0),P.Y(lo),P.X(10),P.Y(lo),C.g,1.5);text(ctx,"energy",P.X(0)+4,P.Y(hi)+12,C.g,"left",SM);text(ctx,"progress of reaction →",P.X(10),P.Y(lo)-6,C.g,"right",SM);
 curve(top,C.coral,3);if(v.cat==="1")curve(top2,C.blue,2.5,[6,4]);
 text(ctx,"reactants",P.X(1),P.Y(base)-8,C.ink,"center",B);text(ctx,"products",P.X(9),P.Y(prod)-8,C.ink,"center",B);
 arrow(ctx,P.X(3),P.Y(base),P.X(3),P.Y(top-5),C.purple);text(ctx,"Ea",P.X(3)+6,P.Y((base+top)/2),C.purple,"left",B);
 arrow(ctx,P.X(9.6),P.Y(base),P.X(9.6),P.Y(prod),C.g2);text(ctx,"ΔH",P.X(9.6)-6,P.Y((base+prod)/2),C.g2,"right",B);line(ctx,P.X(8),P.Y(base),P.X(10),P.Y(base),C.muted,1,[4,4]);
 r.innerText=`${dh<0?"Exothermic":"Endothermic"}: ΔH = ${dh} kJ/mol (products ${dh<0?"lower":"higher"} than reactants). Ea = ${ea} kJ/mol.${v.cat==="1"?"\nCatalyst (blue dashed): lower activation energy, same ΔH.":""}`;};o.redraw();}};

/* Chemical cells / electrode potentials */
const EP=[["Mg²⁺/Mg",-2.37],["Al³⁺/Al",-1.66],["Zn²⁺/Zn",-0.76],["Fe²⁺/Fe",-0.44],["Pb²⁺/Pb",-0.13],["H⁺/H₂",0],["Cu²⁺/Cu",0.34],["Ag⁺/Ag",0.80]];
A.chemcell={title:"Cells & electrode potentials",help:"Two different metals make a cell. The bigger the difference in reactivity (E°), the bigger the voltage. Electrons flow from the more reactive (more negative) side.",
init(el){const o=canvas(el,270);const v=controls(el,[{id:"a",label:"Left half-cell",options:EP.map((e,i)=>[String(i),e[0]]),value:"2"},{id:"b",label:"Right half-cell",options:EP.map((e,i)=>[String(i),e[0]]),value:"6"}],()=>{});const r=readout(el);let t=0;
o.redraw=()=>{clear(o);const ctx=o.ctx;const a=EP[+v.a],b=EP[+v.b];const E=b[1]-a[1];
 [[o.W*0.25,a],[o.W*0.75,b]].forEach(([x,e])=>{ctx.fillStyle="rgba(47,111,214,.12)";ctx.fillRect(x-60,120,120,o.H-140);ctx.strokeStyle=C.g;ctx.lineWidth=2;ctx.strokeRect(x-60,100,120,o.H-120);ctx.fillStyle="#9aa3a8";ctx.fillRect(x-8,60,16,o.H-110);text(ctx,e[0],x,o.H-6,C.ink,"center",B);text(ctx,`E° = ${e[1]} V`,x,o.H-26,C.muted,"center",SM);});
 ctx.strokeStyle=C.ink;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(o.W*0.25,60);ctx.lineTo(o.W*0.25,30);ctx.lineTo(o.W*0.75,30);ctx.lineTo(o.W*0.75,60);ctx.stroke();
 ctx.fillStyle="#fff";ctx.beginPath();ctx.arc(o.W/2,30,22,0,7);ctx.fill();ctx.stroke();text(ctx,`${Math.abs(E).toFixed(2)} V`,o.W/2,35,C.coralD,"center","700 13px Inter");
 ctx.strokeStyle=C.muted;ctx.beginPath();ctx.moveTo(o.W*0.25+40,110);ctx.quadraticCurveTo(o.W/2,70,o.W*0.75-40,110);ctx.stroke();text(ctx,"salt bridge",o.W/2,95,C.muted,"center",SM);
 if(E!==0){const dir=E>0?1:-1;for(let k=0;k<4;k++){const s=((t*0.4+k/4)%1);const x=dir>0?o.W*0.25+s*o.W*0.5:o.W*0.75-s*o.W*0.5;if(Math.abs(x-o.W/2)>24)text(ctx,"e⁻",x,26,C.blue,"center","700 12px Inter");}}
 const neg=E>0?a:b,pos=E>0?b:a;r.innerText=E===0?"Same half-cells: no voltage.":`E°cell = E°(more positive) − E°(more negative) = ${pos[1]} − (${neg[1]}) = ${Math.abs(E).toFixed(2)} V\nElectrons flow from ${neg[0]} (oxidised, negative electrode) to ${pos[0]} (reduced).`;};
loop(o,dt=>{t+=dt;o.redraw();});}};

/* Dynamic equilibrium & Le Chatelier */
A.equilibrium={title:"Dynamic equilibrium & Le Chatelier",help:"A ⇌ B. Both reactions keep happening. At equilibrium the rates are equal and the amounts stop changing. Disturb it and watch it shift to oppose the change.",
init(el){const o=canvas(el,300);const v=controls(el,[{id:"kf",label:"Forward rate constant",min:0.1,max:2,step:0.1,value:1},{id:"kb",label:"Backward rate constant",min:0.1,max:2,step:0.1,value:0.5}],()=>{});const r=readout(el);let A_=100,B_=0,t=0,hist=[];
buttons(el,[["+ Add more A",()=>{A_+=50;}],["− Remove some B",()=>{B_=Math.max(0,B_-40);}],["↺ Reset",()=>{A_=100;B_=0;t=0;hist=[];},"coral"]]);
o.redraw=()=>{clear(o);const ctx=o.ctx;const P=plot(o,0,Math.max(20,t),0,160,40);P.axes("time","amount",[5,20]);ctx.lineWidth=2.5;[[0,C.blue],[1,C.coral]].forEach(([k,c])=>{ctx.strokeStyle=c;ctx.beginPath();hist.forEach((h,i)=>i?ctx.lineTo(P.X(h[0]),P.Y(h[1+k])):ctx.moveTo(P.X(h[0]),P.Y(h[1+k])));ctx.stroke();});
 text(ctx,`A ${A_.toFixed(0)}`,o.W-70,30,C.blue,"left",B);text(ctx,`B ${B_.toFixed(0)}`,o.W-70,50,C.coral,"left",B);
 const rf=v.kf*A_*0.05,rb=v.kb*B_*0.05;r.innerText=`Forward rate ${rf.toFixed(2)}, backward rate ${rb.toFixed(2)}${Math.abs(rf-rb)<0.05?" → equal: dynamic equilibrium":""}\nK = kf/kb = ${(v.kf/v.kb).toFixed(2)} = [B]/[A] at equilibrium. Adding A or removing B shifts the position to the right (more B).`;};
loop(o,dt=>{const s=dt*2;const f=v.kf*A_*0.05*s*5,b=v.kb*B_*0.05*s*5;A_+=b-f;B_+=f-b;t+=s;if(!hist.length||t-hist[hist.length-1][0]>0.1)hist.push([t,A_,B_]);o.redraw();});}};

/* Haber process yield */
A.haber={title:"Haber process: yield vs conditions",help:"N₂ + 3H₂ ⇌ 2NH₃ (exothermic). High pressure favours fewer gas molecules (more NH₃); low temperature favours the exothermic direction but is too slow. The real conditions are a compromise.",
init(el){const o=canvas(el,300);const v=controls(el,[{id:"T",label:"Temperature (°C)",min:200,max:600,step:25,value:450},{id:"p",label:"Pressure (atm)",min:50,max:400,step:25,value:200}],()=>o.redraw());const r=readout(el);
const yld=(T,p)=>{const k=Math.exp(-(T-200)/110);return Math.min(98,100*(1-Math.exp(-k*p/40)));};
o.redraw=()=>{clear(o);const P=plot(o,0,400,0,100,44);P.axes("pressure / atm","% NH₃",[50,10]);[200,300,400,500,600].forEach((T,i)=>{P.fn(p=>yld(T,p),[C.blue,C.g2,C.coral,C.purple,C.coralD][i],1.8,1,400);text(o.ctx,`${T}°C`,P.X(400)-4,P.Y(yld(T,400))-4,C.muted,"right",SM);});P.dot(v.p,yld(v.T,v.p),C.ink,7);
 const rate=Math.exp((v.T-450)/90);r.innerText=`At ${v.T} °C and ${v.p} atm: ≈ ${yld(v.T,v.p).toFixed(0)}% NH₃ at equilibrium (illustrative), relative rate ${rate.toFixed(2)}× the usual.\nIndustry uses ~450 °C, ~200 atm, iron catalyst: decent rate, decent yield, affordable equipment. Unreacted gases are recycled.`;};o.redraw();}};

/* Fractional distillation */
const FR=[["Refinery gases","< 25 °C","C1–C4","bottled gas"],["Petrol","40 °C","C5–C10","car fuel"],["Kerosene","150 °C","C10–C16","jet fuel"],["Diesel","220 °C","C14–C20","lorries, trains"],["Fuel oil","300 °C","C20–C40","ships, power stations"],["Bitumen","> 350 °C","C40+","roads, roofs"]];
A.fractional={title:"Fractional distillation of crude oil",help:"Crude oil is heated and vapour rises up a column that's hot at the bottom and cool at the top. Each fraction condenses at the level matching its boiling point. Click a fraction.",
init(el){const o=canvas(el,320);const r=readout(el);let sel=1,t=0;
o.c.addEventListener("click",e=>{const b=o.c.getBoundingClientRect();const y=e.clientY-b.top;const i=Math.floor((y-20)/((o.H-40)/6));if(i>=0&&i<6){sel=i;}});
o.redraw=()=>{clear(o);const ctx=o.ctx;const x=o.W*0.3,w=110,h=(o.H-40)/6;const g=ctx.createLinearGradient(0,20,0,o.H-20);g.addColorStop(0,"#dfeefa");g.addColorStop(1,"#ffd3c4");ctx.fillStyle=g;ctx.fillRect(x,20,w,o.H-40);ctx.strokeStyle=C.g;ctx.lineWidth=2;ctx.strokeRect(x,20,w,o.H-40);
 FR.forEach((f,i)=>{const y=20+h*i+h/2;line(ctx,x+w,y,x+w+60,y,i===sel?C.coralD:C.g,i===sel?4:2);text(ctx,f[0],x+w+68,y+5,i===sel?C.coralD:C.ink,"left",i===sel?"700 14px Inter":B);text(ctx,f[1],x-8,y+5,C.muted,"right",SM);line(ctx,x,y+h/2,x+w,y+h/2,"rgba(0,0,0,.15)",1);});
 for(let k=0;k<14;k++){const p=((t*0.2+k/14)%1);const y=o.H-20-p*(o.H-40);dot(ctx,x+15+(k*37)%(w-30),y,"rgba(255,255,255,.8)",3);}
 text(ctx,"hot",x+w/2,o.H-6,C.coralD,"center",SM);text(ctx,"cool",x+w/2,14,C.blue,"center",SM);
 const f=FR[sel];r.innerText=`${f[0]}: boiling range ${f[1]}, ${f[2]} carbon atoms, used for ${f[3]}.\nShorter chains: lower boiling point, less viscous, more flammable, collected higher up.`;};
loop(o,dt=>{t+=dt;o.redraw();});}};

/* Homologous series builder */
const SER={alkane:["Alkane","ane",n=>`C${n}H${2*n+2}`,"C–C single bonds only (saturated)"],alkene:["Alkene","ene",n=>`C${n}H${2*n}`,"one C=C double bond (unsaturated)"],alcohol:["Alcohol","anol",n=>`C${n}H${2*n+1}OH`,"–OH functional group"],acid:["Carboxylic acid","anoic acid",n=>`C${n-1}H${2*n-1}COOH`.replace("C0H1COOH","HCOOH"),"–COOH functional group"],amine:["Amine","ylamine",n=>`C${n}H${2*n+1}NH₂`,"–NH₂ group (a base)"]};
const STEM=["","meth","eth","prop","but","pent","hex"];
A.organicbuild={title:"Homologous series: build a molecule",help:"Choose a series and chain length. Each member differs by CH₂. The functional group decides the reactions.",
init(el){const o=canvas(el,240);const v=controls(el,[{id:"s",label:"Series",options:Object.keys(SER).map(k=>[k,SER[k][0]]),value:"alcohol"},{id:"n",label:"Carbons",min:1,max:6,step:1,value:2}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const ctx=o.ctx;let n=v.n;const s=v.s;if(s==="alkene"&&n<2)n=2;const gap=60,x0=o.W/2-(n-1)*gap/2-20,y=o.H/2;const F="700 18px 'JetBrains Mono',monospace";
 for(let i=0;i<n;i++){const x=x0+i*gap;text(ctx,"C",x,y+6,C.ink,"center",F);
  const dbl=s==="alkene"&&i===0;if(i<n-1){line(ctx,x+10,y,x+gap-10,y,C.g,2);if(dbl)line(ctx,x+10,y-5,x+gap-10,y-5,C.g,2);}
  const isAcid=s==="acid"&&i===n-1;
  if(!dbl||true){const hUp=!(isAcid);if(hUp&&!(s==="alkene"&&i<=1)){line(ctx,x,y-10,x,y-30,C.g,2);text(ctx,"H",x,y-36,C.ink,"center",F);}
   if(!isAcid&&!(s==="alkene"&&i<=1)){line(ctx,x,y+10,x,y+30,C.g,2);text(ctx,"H",x,y+48,C.ink,"center",F);}
   if(s==="alkene"&&i<=1){line(ctx,x,y+10,x,y+30,C.g,2);text(ctx,"H",x,y+48,C.ink,"center",F);}}
  if(i===0){line(ctx,x-10,y,x-30,y,C.g,2);text(ctx,"H",x-38,y+6,C.ink,"center",F);}}
 const xe=x0+(n-1)*gap;
 if(s==="alkane"||s==="alkene"){line(ctx,xe+10,y,xe+30,y,C.g,2);text(ctx,"H",xe+38,y+6,C.ink,"center",F);}
 if(s==="alcohol"){line(ctx,xe+10,y,xe+30,y,C.coral,2);text(ctx,"O–H",xe+52,y+6,C.coralD,"center",F);}
 if(s==="amine"){line(ctx,xe+10,y,xe+30,y,C.coral,2);text(ctx,"NH₂",xe+52,y+6,C.coralD,"center",F);}
 if(s==="acid"){line(ctx,xe,y-10,xe,y-30,C.coral,2);line(ctx,xe+5,y-10,xe+5,y-30,C.coral,2);text(ctx,"O",xe+2,y-36,C.coralD,"center",F);line(ctx,xe+10,y,xe+30,y,C.coral,2);text(ctx,"O–H",xe+52,y+6,C.coralD,"center",F);}
 const S=SER[s];const name=s==="amine"?STEM[n]+"ylamine":STEM[n]+S[1];r.innerText=`${name.charAt(0).toUpperCase()+name.slice(1)}: ${S[2](n)}\n${S[0]}: ${S[3]}.${s==="alkene"&&v.n<2?" (Alkenes need at least 2 carbons.)":""}`;};o.redraw();}};

/* Chromatography */
A.chromatography={title:"Paper chromatography & Rf values",help:"The solvent moves up the paper carrying the dyes. Dyes more attracted to the solvent travel further. Rf = distance moved by spot ÷ distance moved by solvent.",
init(el){const o=canvas(el,300);const v=controls(el,[{id:"ink",label:"Sample",options:[["a","Black ink (3 dyes)"],["b","Green food colouring (2 dyes)"],["c","Pure substance (1 dye)"]],value:"a"}],()=>{t=0;});const r=readout(el);let t=0;
buttons(el,[["▶ Run again",()=>t=0,"coral"]]);
const D={a:[[0.25,"#3a3aa0"],[0.55,"#d23b6b"],[0.8,"#e8c21b"]],b:[[0.35,"#2a7fd4"],[0.7,"#e8c21b"]],c:[[0.6,"#c0392b"]]};
o.redraw=()=>{clear(o);const ctx=o.ctx;const px=o.W/2-90,pw=180,base=o.H-50,top=30;ctx.fillStyle="#fff";ctx.fillRect(px,top-10,pw,o.H-30);ctx.strokeStyle=C.g;ctx.strokeRect(px,top-10,pw,o.H-30);
 const sf=Math.min(1,t/6);const sy=base-(base-top)*sf;ctx.fillStyle="rgba(47,111,214,.1)";ctx.fillRect(px,sy,pw,base-sy+30);line(ctx,px,base,px+pw,base,C.muted,1,[4,4]);text(ctx,"pencil line",px-6,base+4,C.muted,"right",SM);
 line(ctx,px,sy,px+pw,sy,C.blue,1.5);text(ctx,"solvent front",px+pw+6,sy+4,C.blue,"left",SM);
 const dy=D[v.ink];dy.forEach(([rf,c])=>{const y=base-(base-top)*sf*rf;ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(o.W/2,y,9,6,0,0,7);ctx.fill();if(sf>=1)text(ctx,`Rf ${rf}`,o.W/2+16,y+4,C.ink,"left",SM);});
 r.innerText=sf<1?"Solvent rising…":`${dy.length} spot${dy.length>1?"s":""}: ${dy.length>1?"a mixture":"a pure substance (only one spot)"}. Rf values: ${dy.map(d=>d[0]).join(", ")}.\nIdentify a substance by matching its Rf with a known reference in the same solvent.`;};
loop(o,dt=>{t+=dt;o.redraw();});}};

/* Greenhouse effect */
A.greenhouse={title:"The greenhouse effect",help:"Sunlight (short wavelength) passes through the atmosphere and warms the Earth. The Earth gives off infrared; greenhouse gases absorb and re-emit some of it, keeping the Earth warmer.",
init(el){const o=canvas(el,280);const v=controls(el,[{id:"co2",label:"CO₂ (ppm)",min:180,max:800,step:10,value:420}],()=>{});const r=readout(el);let rays=[],t=0;
o.redraw=()=>{clear(o);const ctx=o.ctx;const g=ctx.createLinearGradient(0,0,0,o.H);g.addColorStop(0,"#0f2a44");g.addColorStop(.55,"#5d8fc2");g.addColorStop(1,"#cfe3f2");ctx.fillStyle=g;ctx.fillRect(0,0,o.W,o.H-40);ctx.fillStyle="#6aa84f";ctx.fillRect(0,o.H-40,o.W,40);
 const n=Math.round(v.co2/40);for(let i=0;i<n;i++)dot(ctx,(i*83)%o.W,70+(i*37)%80,"rgba(255,255,255,.55)",3);
 rays.forEach(ry=>{ctx.strokeStyle=ry.ir?"rgba(255,80,60,.9)":"rgba(255,230,80,.95)";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(ry.x,ry.y);ctx.lineTo(ry.x-ry.vx*0.06,ry.y-ry.vy*0.06);ctx.stroke();});
 const T=14+3*Math.log2(v.co2/280)*1.1;text(ctx,`Average temperature ≈ ${T.toFixed(1)} °C (illustrative)`,o.W/2,o.H-14,"#fff","center",B);
 r.innerText=`CO₂ = ${v.co2} ppm (pre-industrial ≈ 280 ppm). Yellow: incoming sunlight. Red: outgoing infrared.\nMore greenhouse gas → more infrared absorbed and re-emitted back down → enhanced greenhouse effect → global warming.`;};
loop(o,dt=>{t+=dt;if(Math.random()<dt*6)rays.push({x:rnd(0,o.W),y:0,vx:40,vy:160,ir:false});rays.forEach(ry=>{ry.x+=ry.vx*dt;ry.y+=ry.vy*dt;if(!ry.ir&&ry.y>o.H-42){ry.ir=true;ry.vy=-140;ry.vx=rnd(-40,40);}
 if(ry.ir&&ry.y<150&&ry.y>60&&!ry.hit&&Math.random()<v.co2/1400*dt*8){ry.hit=true;ry.vy=Math.abs(ry.vy);ry.vx=-ry.vx;}if(ry.ir&&ry.y>o.H-42&&ry.hit)ry.y=-99;});rays=rays.filter(ry=>ry.y>-5&&ry.x>-10&&ry.x<o.W+10);o.redraw();});}};

/* Ionisation energies */
const IE1=[1312,2372,520,900,801,1086,1402,1314,1681,2081,496,738,578,787,1012,1000,1251,1521,419,590];
const SY=["H","He","Li","Be","B","C","N","O","F","Ne","Na","Mg","Al","Si","P","S","Cl","Ar","K","Ca"];
A.ionisation={title:"First ionisation energies (H to Ca)",help:"Peaks at the noble gases; drops at the start of each period. Small dips at groups 3 and 6 are evidence for sub-shells. Hover or tap a bar.",
init(el){const o=canvas(el,300);const r=readout(el);let sel=11,P;
o.c.addEventListener("pointermove",e=>{const b=o.c.getBoundingClientRect();const x=e.clientX-b.left;const i=Math.round((x-50)/((o.W-62)/20)-0.5);if(i>=0&&i<20&&i!==sel){sel=i;o.redraw();}});
o.redraw=()=>{clear(o);P=plot(o,0,20,0,2600,50);P.axes("","kJ/mol",[5,500]);const ctx=o.ctx;const w=(P.X(1)-P.X(0))*0.8;
 IE1.forEach((y,i)=>{ctx.fillStyle=i===sel?C.coralD:[1,9,17].includes(i)?C.purple:C.g3;ctx.fillRect(P.X(i+0.5)-w/2,P.Y(y),w,P.Y(0)-P.Y(y));text(ctx,SY[i],P.X(i+0.5),o.H-12,C.ink,"center",SM);});
 const z=sel+1;const notes={5:"Dip from Be to B: B's electron is in a 2p sub-shell, slightly higher in energy and shielded by 2s.",8:"Dip from N to O: O has a paired 2p electron; pair repulsion makes it easier to remove.",13:"Dip Mg → Al: 3p electron.",16:"Dip P → S: paired 3p electron."};
 r.innerText=`${SY[sel]} (Z = ${z}): ${IE1[sel]} kJ/mol\n${notes[z]||(([2,10,18].includes(z))?"Noble gas: full shell, highest in its period.":([3,11,19].includes(z))?"Group 1: new shell, further out, more shielding → big drop.":"Across a period: more protons, similar shielding → IE generally rises.")}`;};o.redraw();}};

/* Ideal gas */
A.idealgas={title:"Ideal gas law: pV = nRT",help:"Change the temperature, volume or amount of gas. Particles move faster when hotter and hit the walls more often in a smaller volume, raising the pressure.",
init(el){const o=canvas(el,280);const v=controls(el,[{id:"T",label:"Temperature (K)",min:100,max:800,step:10,value:300},{id:"V",label:"Volume (dm³)",min:5,max:30,step:1,value:20},{id:"n",label:"Amount (mol)",min:0.2,max:2,step:0.1,value:1}],()=>{});const r=readout(el);let ps=[];
o.redraw=()=>{clear(o);const ctx=o.ctx;const w=(o.W-180)*v.V/30;ctx.strokeStyle=C.g;ctx.lineWidth=3;ctx.strokeRect(20,20,w,o.H-40);ctx.fillStyle="#9aa3a8";ctx.fillRect(20+w,20,12,o.H-40);ps.forEach(p=>dot(ctx,p.x,p.y,C.coral,4));
 const p=v.n*8.31*v.T/(v.V/1000);text(ctx,`p = ${(p/1000).toFixed(0)} kPa`,o.W-20,o.H/2,C.coralD,"right","700 20px Inter");
 r.innerText=`p = nRT/V = ${v.n} × 8.31 × ${v.T} ÷ ${(v.V/1000).toFixed(3)} m³ = ${(p/1000).toFixed(0)} kPa\nUse SI units: V in m³ (dm³ ÷ 1000), T in kelvin (°C + 273), p in Pa.`;};
loop(o,dt=>{const N=Math.round(v.n*30);while(ps.length<N)ps.push({x:rnd(30,100),y:rnd(30,o.H-30),a:rnd(0,7)});ps.length=N;const w=(o.W-180)*v.V/30;const sp=Math.sqrt(v.T)*8;
 ps.forEach(p=>{p.x+=Math.cos(p.a)*sp*dt;p.y+=Math.sin(p.a)*sp*dt;if(p.x<24||p.x>16+w){p.a=Math.PI-p.a;p.x=Math.max(24,Math.min(16+w,p.x));}if(p.y<24||p.y>o.H-24){p.a=-p.a;p.y=Math.max(24,Math.min(o.H-24,p.y));}});o.redraw();});}};

/* VSEPR shapes */
const VS={"2,0":["Linear",180,"CO₂, BeCl₂"],"3,0":["Trigonal planar",120,"BF₃"],"2,1":["Bent",118,"SO₂"],"4,0":["Tetrahedral",109.5,"CH₄"],"3,1":["Trigonal pyramidal",107,"NH₃"],"2,2":["Bent (V-shaped)",104.5,"H₂O"],"5,0":["Trigonal bipyramidal","90 & 120","PCl₅"],"6,0":["Octahedral",90,"SF₆"],"4,2":["Square planar",90,"XeF₄"]};
A.vsepr={title:"Shapes of molecules (electron pair repulsion)",help:"Count bonding pairs and lone pairs round the central atom. Pairs repel and spread out; lone pairs repel more, squeezing bond angles by about 2.5° each.",
init(el){const o=canvas(el,300);const v=controls(el,[{id:"b",label:"Bonding pairs",min:2,max:6,step:1,value:3},{id:"l",label:"Lone pairs",min:0,max:2,step:1,value:1},{id:"rot",label:"Rotate",min:0,max:360,step:1,value:30}],()=>o.redraw());const r=readout(el);
const DIRS={2:[[1,0,0],[-1,0,0]],3:[[1,0,0],[-.5,.866,0],[-.5,-.866,0]],4:[[0,0,1],[.943,0,-.333],[-.471,.816,-.333],[-.471,-.816,-.333]],5:[[0,0,1],[0,0,-1],[1,0,0],[-.5,.866,0],[-.5,-.866,0]],6:[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]};
o.redraw=()=>{clear(o);const ctx=o.ctx;let b=v.b,l=v.l;if(b+l>6)l=6-b;const key=`${b},${l}`;const tot=b+l;const dirs=DIRS[tot]||DIRS[4];const a=v.rot*Math.PI/180;const cx=o.W*0.4,cy=o.H/2,R=95;
 const pr=([x,y,z])=>{const X=x*Math.cos(a)-y*Math.sin(a),Y=x*Math.sin(a)+y*Math.cos(a);return[cx+X*R,cy-(z*0.95-Y*0.3)*R,Y];};
 let lonesIdx=tot===5?[2,3].slice(0,l):tot===6?[4,5].slice(0,l):[...Array(l)].map((_,i)=>i);if(tot===4&&l)lonesIdx=[0,1].slice(0,l);if(tot===3&&l)lonesIdx=[0];
 const items=dirs.map((d,i)=>({d,p:pr(d),lone:lonesIdx.includes(i)})).sort((x,y)=>x.p[2]-y.p[2]);
 items.forEach(it=>{if(it.lone){ctx.fillStyle="rgba(255,111,89,.25)";ctx.beginPath();ctx.ellipse(cx+(it.p[0]-cx)*0.55,cy+(it.p[1]-cy)*0.55,18,12,Math.atan2(it.p[1]-cy,it.p[0]-cx),0,7);ctx.fill();text(ctx,"••",cx+(it.p[0]-cx)*0.55,cy+(it.p[1]-cy)*0.55+5,C.coralD,"center",BIG);}else{line(ctx,cx,cy,it.p[0],it.p[1],C.g,4);dot(ctx,it.p[0],it.p[1],C.blue,14);}});
 dot(ctx,cx,cy,C.g,18);
 const s=VS[key];r.innerText=s?`${b} bonding pair${b>1?"s":""}, ${l} lone pair${l!==1?"s":""} → ${s[0]}, bond angle ${s[1]}°. Example: ${s[2]}`:`${b} bonding + ${l} lone pairs: not a common A-level shape; try another combination.`;};o.redraw();}};

/* Maxwell-Boltzmann */
A.maxwell={title:"Maxwell–Boltzmann distribution",help:"The area under the curve beyond Ea is the fraction of molecules with enough energy to react. Raise T or add a catalyst to see why rate increases.",
init(el){const o=canvas(el,300);const v=controls(el,[{id:"T",label:"Temperature",min:200,max:800,step:20,value:300},{id:"ea",label:"Activation energy",min:5,max:20,step:0.5,value:12},{id:"cat",label:"Catalyst (lowers Ea)",options:[["0","No"],["1","Yes"]],value:"0"},{id:"cmp",label:"Compare with T + 100",options:[["0","No"],["1","Yes"]],value:"1"}],()=>o.redraw());const r=readout(el);
const f=(E,T)=>{const kT=T/100;return Math.sqrt(E)*Math.exp(-E/kT)/Math.pow(kT,1.5)*2.2;};const frac=(Ea,T)=>{let s=0,tot=0;for(let E=0;E<40;E+=0.02){const y=f(E,T);tot+=y;if(E>=Ea)s+=y;}return s/tot;};
o.redraw=()=>{clear(o);const P=plot(o,0,25,0,0.6,40);const ctx=o.ctx;const Ea=v.cat==="1"?v.ea*0.65:v.ea;
 ctx.fillStyle="rgba(255,111,89,.3)";ctx.beginPath();ctx.moveTo(P.X(Ea),P.Y(0));for(let E=Ea;E<=25;E+=0.1)ctx.lineTo(P.X(E),P.Y(f(E,v.T)));ctx.lineTo(P.X(25),P.Y(0));ctx.fill();
 P.axes("energy","number of molecules",[5,0.1]);P.fn(E=>f(E,v.T),C.coral,3,0,25);if(v.cmp==="1")P.fn(E=>f(E,v.T+100),C.blue,2,0,25);
 line(ctx,P.X(Ea),P.Y(0),P.X(Ea),P.Y(0.55),C.purple,2,[5,4]);text(ctx,v.cat==="1"?"Ea (catalysed)":"Ea",P.X(Ea)+4,P.Y(0.52),C.purple,"left",B);
 const a=frac(Ea,v.T),b=frac(Ea,v.T+100);r.innerText=`Fraction with E ≥ Ea at T = ${v.T}: ${(a*100).toFixed(2)}%${v.cmp==="1"?`   at T = ${v.T+100}: ${(b*100).toFixed(2)}% (×${(b/a).toFixed(1)})`:""}\nHigher T: peak lower and further right, total area unchanged. Catalyst: Ea moves left, curve unchanged.`;};o.redraw();}};

/* Gibbs free energy */
A.gibbs={title:"Feasibility: ΔG = ΔH − TΔS",help:"A reaction is feasible when ΔG ≤ 0. The line crosses zero at T = ΔH/ΔS. Try all four sign combinations of ΔH and ΔS.",
init(el){const o=canvas(el,300);const v=controls(el,[{id:"h",label:"ΔH (kJ/mol)",min:-200,max:200,step:5,value:178},{id:"s",label:"ΔS (J/K/mol)",min:-300,max:300,step:5,value:161}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const {h,s}=v;const g=T=>h-T*s/1000;const P=plot(o,0,2000,-400,400,50);P.axes("T / K","ΔG / kJ mol⁻¹",[250,100]);const ctx=o.ctx;ctx.fillStyle="rgba(58,166,118,.1)";ctx.fillRect(P.X(0),P.Y(0),P.X(2000)-P.X(0),P.Y(-400)-P.Y(0));text(ctx,"feasible (ΔG < 0)",P.X(1990),P.Y(-380),C.ok,"right",B);P.fn(g,C.coral,3);
 let msg;if(s===0)msg=h<0?"Always feasible (ΔS = 0, ΔH < 0).":"Never feasible.";else{const Tc=h*1000/s;if(h<0&&s>0)msg="ΔH < 0, ΔS > 0: feasible at all temperatures.";else if(h>0&&s<0)msg="ΔH > 0, ΔS < 0: never feasible.";else if(h>0&&s>0)msg=`Feasible above T = ΔH/ΔS = ${Tc.toFixed(0)} K.`;else msg=`Feasible below T = ΔH/ΔS = ${Tc.toFixed(0)} K.`;if(Tc>0&&Tc<2000)P.dot(Tc,0,C.g,6,`${Tc.toFixed(0)} K`);}
 r.innerText=`ΔG = ${h} − T × ${s}/1000\n${msg} (Convert ΔS from J to kJ!)`;};o.redraw();}};

/* Transition metal colour */
const CPX=[["[Cu(H₂O)₆]²⁺","pale blue",620,"#7fb7e6"],["[CuCl₄]²⁻","yellow-green",430,"#c8d84a"],["[Cu(NH₃)₄(H₂O)₂]²⁺","deep blue",600,"#2a4fd0"],["[Co(H₂O)₆]²⁺","pink",510,"#f2a0b5"],["[CoCl₄]²⁻","blue",650,"#2f6fd6"],["[Fe(H₂O)₆]³⁺","yellow/brown",450,"#d9a72c"],["[Fe(H₂O)₆]²⁺","pale green",700,"#bfe3a6"],["MnO₄⁻","purple",530,"#7b2fa0"]];
A.complexcolour={title:"Why transition metal complexes are coloured",help:"Ligands split the d-orbitals. Electrons absorb light with energy ΔE = hf to jump up. We see the complementary colour of what's absorbed. Changing the ligand changes ΔE and so the colour.",
init(el){const o=canvas(el,280);const v=controls(el,[{id:"c",label:"Complex",options:CPX.map((c,i)=>[String(i),c[0]]),value:"0"}],()=>o.redraw());const r=readout(el);
const wl2rgb=l=>{let R=0,G=0,Bb=0;if(l<440){R=(440-l)/60;Bb=1;}else if(l<490){G=(l-440)/50;Bb=1;}else if(l<510){G=1;Bb=(510-l)/20;}else if(l<580){R=(l-510)/70;G=1;}else if(l<645){R=1;G=(645-l)/65;}else R=1;return`rgb(${R*255|0},${G*255|0},${Bb*255|0})`;};
o.redraw=()=>{clear(o);const ctx=o.ctx;const c=CPX[+v.c];const sx=20,sw=o.W*0.55;for(let l=400;l<=700;l++){ctx.fillStyle=wl2rgb(l);ctx.fillRect(sx+(l-400)/300*sw,30,sw/300+1,40);}
 const ax=sx+(c[2]-400)/300*sw;ctx.fillStyle="rgba(0,0,0,.55)";ctx.fillRect(ax-18,30,36,40);text(ctx,"absorbed",ax,88,C.ink,"center",SM);
 ctx.fillStyle=c[3];ctx.beginPath();ctx.moveTo(o.W*0.75,60);ctx.lineTo(o.W*0.75,200);ctx.quadraticCurveTo(o.W*0.75+40,230,o.W*0.75+80,200);ctx.lineTo(o.W*0.75+80,60);ctx.fill();ctx.strokeStyle=C.g;ctx.lineWidth=2;ctx.stroke();text(ctx,c[1],o.W*0.75+40,250,C.ink,"center",B);
 const gap=(700-c[2])/3+20;line(ctx,60,200,160,200,C.g,3);line(ctx,60,200-gap,160,200-gap,C.g,3);arrow(ctx,110,196,110,204-gap,C.coralD);text(ctx,"ΔE = hf",170,200-gap/2,C.coralD,"left",B);text(ctx,"split d-orbitals",110,222,C.muted,"center",SM);
 r.innerText=`${c[0]} absorbs around ${c[2]} nm and appears ${c[1]}.\nColour depends on the metal, its oxidation state, the ligands and the coordination number.`;};o.redraw();}};

/* Reaction mechanisms */
const MECH={frs:["Free-radical substitution (CH₄ + Cl₂)",["Initiation: UV light splits Cl₂ → 2Cl• (homolytic fission)","Propagation 1: Cl• + CH₄ → HCl + •CH₃","Propagation 2: •CH₃ + Cl₂ → CH₃Cl + Cl• (radical regenerated)","Termination: two radicals join, e.g. •CH₃ + Cl• → CH₃Cl"]],
 ns:["Nucleophilic substitution (OH⁻ + CH₃CH₂Br)",["The C–Br bond is polar: Cδ+ and Brδ−","OH⁻ lone pair attacks the δ+ carbon (curly arrow from lone pair to C)","C–Br bond breaks heterolytically: both electrons go to Br (arrow from bond to Br)","Products: CH₃CH₂OH + Br⁻"]],
 ea:["Electrophilic addition (HBr + propene)",["C=C is electron-rich; H–Br is polar (Hδ+)","Curly arrow from the C=C to Hδ+; H–Br electrons move to Br","Carbocation forms: the more stable secondary one (Markovnikov)","Br⁻ lone pair attacks the carbocation → 2-bromopropane (major)"]],
 na:["Nucleophilic addition (CN⁻ + ethanal)",["C=O is polar: Cδ+ Oδ−","CN⁻ lone pair attacks the δ+ carbon; the π electrons move onto O","Alkoxide intermediate (O⁻)","O⁻ takes H⁺ from HCN/acid → 2-hydroxypropanenitrile (racemic mixture)"]],
 es:["Electrophilic substitution (nitration of benzene)",["Make the electrophile: HNO₃ + 2H₂SO₄ → NO₂⁺ + H₃O⁺ + 2HSO₄⁻","Delocalised ring electrons attack NO₂⁺ (arrow from ring to N)","Intermediate: positive charge, broken delocalisation","C–H electrons return to the ring, H⁺ lost → nitrobenzene; ring stability restored"]],
 ae:["Nucleophilic addition–elimination (ethanoyl chloride + water)",["C=O carbon is very δ+ (both O and Cl pull electrons)","Water's lone pair attacks C; π electrons go to O (addition)","C=O reforms and Cl⁻ leaves (elimination)","H⁺ is lost → ethanoic acid + HCl (misty fumes)"]]};
A.mechanism={title:"Reaction mechanisms, step by step",help:"Pick a mechanism and press Next step. Curly arrows always start from an electron pair (lone pair or bond) and point to where the pair ends up.",
init(el){const o=canvas(el,220);const v=controls(el,[{id:"m",label:"Mechanism",options:Object.keys(MECH).map(k=>[k,MECH[k][0]]),value:"ns"}],()=>{k=0;o.redraw();});const r=readout(el);let k=0;
buttons(el,[["Next step ▶",()=>{k=Math.min(k+1,MECH[v.m][1].length-1);o.redraw();},"coral"],["↺ Restart",()=>{k=0;o.redraw();}]]);
o.redraw=()=>{clear(o);const ctx=o.ctx;const S=MECH[v.m][1];S.forEach((s,i)=>{const y=34+i*46;const on=i===k,past=i<k;ctx.fillStyle=on?"#fdeee9":past?"#f1f7f4":"#fafafa";ctx.fillRect(14,y-24,o.W-28,38);ctx.strokeStyle=on?C.coral:C.grid;ctx.strokeRect(14,y-24,o.W-28,38);text(ctx,`${i+1}`,32,y+2,on?C.coralD:C.muted,"center","700 16px Inter");text(ctx,i<=k?s:"…",52,y+1,i<=k?C.ink:C.muted,"left",on?"600 14px Inter":"13px Inter");});
 r.innerText=`${MECH[v.m][0]}: step ${k+1} of ${S.length}. Draw this with curly arrows on paper as you go.`;};o.redraw();}};

/* Spectroscopy: IR + NMR */
const MOL={ethanol:{ir:[[3350,"O–H (alcohol)",90],[2950,"C–H",60],[1050,"C–O",70]],nmr:[[1.2,3,3,"CH₃ (next to CH₂)"],[3.7,2,4,"CH₂ (next to CH₃)"],[2.6,1,1,"OH"]],mr:46},
 ethanoic:{ir:[[3000,"O–H (acid, very broad)",95],[1710,"C=O",95],[1250,"C–O",60]],nmr:[[2.1,3,1,"CH₃ next to C=O"],[11.5,1,1,"COOH"]],mr:60},
 propanone:{ir:[[2950,"C–H",55],[1715,"C=O",95]],nmr:[[2.2,6,1,"2 × CH₃ (equivalent)"]],mr:58},
 ethyl_ethanoate:{ir:[[2980,"C–H",60],[1740,"C=O (ester)",95],[1240,"C–O",80]],nmr:[[1.3,3,3,"CH₃ of ethyl"],[2.0,3,1,"CH₃ next to C=O"],[4.1,2,4,"O–CH₂"]],mr:88}};
A.spectra={title:"Spectroscopy: IR and ¹H NMR",help:"Pick a molecule. IR shows bonds (broad O–H, sharp C=O ~1700 cm⁻¹). NMR shows hydrogen environments: shift, integration (number of H) and splitting (n + 1 rule).",
init(el){const o=canvas(el,320);const v=controls(el,[{id:"m",label:"Molecule",options:Object.keys(MOL).map(k=>[k,k.replace("_"," ")]),value:"ethanol"},{id:"t",label:"Spectrum",options:[["ir","Infrared"],["nmr","¹H NMR"]],value:"nmr"}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const ctx=o.ctx;const M=MOL[v.m];
 if(v.t==="ir"){const P=plot(o,4000,500,0,100,44);P.axes("wavenumber / cm⁻¹","transmittance %",[500,20]);ctx.strokeStyle=C.coral;ctx.lineWidth=2;ctx.beginPath();for(let w=4000;w>=500;w-=4){let y=95;M.ir.forEach(([c,,d])=>{const wd=c>2900&&d>85?300:c>3200?180:30;y-=d*0.9*Math.exp(-((w-c)**2)/(2*wd*wd/4));});y=Math.max(3,y);w===4000?ctx.moveTo(P.X(w),P.Y(y)):ctx.lineTo(P.X(w),P.Y(y));}ctx.stroke();M.ir.forEach(([c,l])=>text(ctx,l,P.X(c),P.Y(12),C.ink,"center",SM));
  r.innerText=`IR of ${v.m.replace("_"," ")}: ${M.ir.map(x=>`${x[1]} ~${x[0]} cm⁻¹`).join("; ")}.\nMass spec M⁺ peak at m/z = ${M.mr}.`;}
 else{const P=plot(o,12,0,0,7,40);P.axes("δ / ppm","",[1,1]);M.nmr.forEach(([d,n,m,l])=>{const sp=0.07;for(let i=0;i<m;i++){const bin=[1,1,2,3,4][m]?[[1],[1,1],[1,2,1],[1,3,3,1],[1,4,6,4,1]][m-1][i]:1;const tot=[1,2,4,8,16][m-1];const h=n*bin/tot*m*0.9;const x=d+(i-(m-1)/2)*sp;line(ctx,P.X(x),P.Y(0),P.X(x),P.Y(h),C.coral,2.5);}text(ctx,`${n}H`,P.X(d),P.Y(n*0.9+0.6),C.ink,"center",SM);});
  r.innerText=`¹H NMR of ${v.m.replace("_"," ")}:\n${M.nmr.map(([d,n,m,l])=>`δ ${d}: ${n}H, ${["singlet","doublet","triplet","quartet","quintet"][m-1]}: ${l}`).join("\n")}`;}};o.redraw();}};

/* Organic synthesis routes */
const FG=["alkane","halogenoalkane","alkene","alcohol (1°)","aldehyde","carboxylic acid","ester","nitrile","amine"];
const RT={"alkane>halogenoalkane":"Cl₂/Br₂, UV light (free-radical substitution)","halogenoalkane>alcohol (1°)":"NaOH(aq), heat under reflux","halogenoalkane>alkene":"KOH in ethanol, heat (elimination)","halogenoalkane>nitrile":"KCN in ethanol, reflux (adds a carbon)","halogenoalkane>amine":"excess NH₃ in ethanol, heat in sealed tube","alkene>alcohol (1°)":"steam, H₃PO₄ catalyst (hydration)","alkene>halogenoalkane":"HBr (electrophilic addition)","alkene>alkane":"H₂, Ni catalyst, 150 °C","alcohol (1°)>aldehyde":"K₂Cr₂O₇/H₂SO₄, distil","alcohol (1°)>alkene":"conc. H₃PO₄, heat (dehydration)","aldehyde>carboxylic acid":"K₂Cr₂O₇/H₂SO₄, reflux","aldehyde>alcohol (1°)":"NaBH₄ (reduction)","carboxylic acid>ester":"alcohol + conc. H₂SO₄, warm","nitrile>carboxylic acid":"dilute acid, reflux (hydrolysis)","nitrile>amine":"LiAlH₄ or H₂/Ni (reduction)","ester>carboxylic acid":"dilute acid, reflux (hydrolysis)"};
A.synthesis={title:"Organic synthesis route finder",help:"Pick a starting group and a target. The finder chains reactions you need to know, with reagents and conditions.",
init(el){const o=canvas(el,260);const v=controls(el,[{id:"a",label:"Start",options:FG.map(f=>[f,f]),value:"alkene"},{id:"b",label:"Target",options:FG.map(f=>[f,f]),value:"ester"}],()=>o.redraw());const r=readout(el);
const route=(a,b)=>{const q=[[a]],seen=new Set([a]);while(q.length){const p=q.shift();const last=p[p.length-1];if(last===b)return p;Object.keys(RT).filter(k=>k.startsWith(last+">")).forEach(k=>{const n=k.split(">")[1];if(!seen.has(n)){seen.add(n);q.push([...p,n]);}});}return null;};
o.redraw=()=>{clear(o);const ctx=o.ctx;let p=route(v.a,v.b);
 if(v.a===v.b){r.innerText="Choose a different target.";return;}
 if(!p){r.innerText="No route with the reactions listed here. (Try an alcohol + acid to make an ester, or go via a halogenoalkane.)";return;}
 if(v.b==="ester")p=p;const w=(o.W-40)/p.length;p.forEach((g,i)=>{const x=20+w*i+w/2;ctx.fillStyle=i===0?"#e6f2ec":i===p.length-1?"#fdeee9":"#fff";ctx.fillRect(x-w/2+8,o.H/2-24,w-16,48);ctx.strokeStyle=C.g;ctx.strokeRect(x-w/2+8,o.H/2-24,w-16,48);text(ctx,g,x,o.H/2+5,C.ink,"center","600 12px Inter");if(i<p.length-1)arrow(ctx,x+w/2-8,o.H/2,x+w/2+8,o.H/2,C.coralD);});
 r.innerText=p.slice(1).map((g,i)=>`${i+1}. ${p[i]} → ${g}: ${RT[p[i]+">"+g]}`).join("\n")+(v.b==="ester"?"\n(An ester needs a carboxylic acid AND an alcohol.)":"");};o.redraw();}};
})();
