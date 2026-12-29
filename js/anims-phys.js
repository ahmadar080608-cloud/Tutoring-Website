/* Physics animations (GCSE + A-level) */
(function(){
const {C,canvas,controls,readout,buttons,loop,plot,clear,r2,r3,text,arrow,drag,poly,line,dot,arc}=KIT;
const A=window.ANIMS;const B="600 14px Inter, sans-serif",BIG="700 18px Inter, sans-serif",SM="12px Inter, sans-serif";
const rnd=(a,b)=>a+Math.random()*(b-a);

/* F = ma */
A.fma={title:"Newton's second law: F = ma",help:"Set the forces and mass, then press Go. A resultant force makes the trolley accelerate; balanced forces mean constant velocity (Newton's first law).",
init(el){const o=canvas(el,250);const v=controls(el,[{id:"F",label:"Driving force (N)",min:0,max:100,step:5,value:60},{id:"f",label:"Friction / drag (N)",min:0,max:100,step:5,value:20},{id:"m",label:"Mass (kg)",min:1,max:50,step:1,value:10}],()=>{});const r=readout(el);let x=0,u=0,run=false;
buttons(el,[["▶ Go",()=>{x=0;u=0;run=true;},"coral"],["⏸ Stop",()=>run=false]]);
o.redraw=()=>{clear(o);const ctx=o.ctx;const a=(v.F-v.f)/v.m;line(ctx,0,o.H-40,o.W,o.H-40,C.g,2);for(let i=0;i<o.W;i+=60)line(ctx,(i-x*20)%o.W+o.W*(i-x*20<0?1:0),o.H-40,(i-x*20)%o.W+o.W*(i-x*20<0?1:0)-10,o.H-30,C.g3,1.5);
 const cx=o.W/2,cy=o.H-80;ctx.fillStyle=C.coral;ctx.fillRect(cx-50,cy-30,100,50);dot(ctx,cx-30,o.H-48,C.ink,9);dot(ctx,cx+30,o.H-48,C.ink,9);text(ctx,`${v.m} kg`,cx,cy+2,"#fff","center",B);
 if(v.F)arrow(ctx,cx+50,cy-5,cx+50+v.F*1.5,cy-5,C.g2);text(ctx,`${v.F} N`,cx+55+v.F*1.5,cy-12,C.g2,"left",SM);if(v.f)arrow(ctx,cx-50,cy-5,cx-50-v.f*1.5,cy-5,"#e5484d");text(ctx,`${v.f} N`,cx-55-v.f*1.5,cy-12,"#e5484d","right",SM);
 text(ctx,`v = ${u.toFixed(1)} m/s`,20,30,C.ink,"left",BIG);
 r.innerText=`Resultant force = ${v.F} − ${v.f} = ${v.F-v.f} N. a = F/m = ${v.F-v.f} ÷ ${v.m} = ${r3(a)} m/s²\n${v.F===v.f?"Balanced forces: no acceleration (stays at rest or constant velocity).":a>0?"Unbalanced forwards: speeds up.":"Unbalanced backwards: slows down."}`;};
loop(o,dt=>{if(run){const a=(v.F-v.f)/v.m;u=Math.max(0,u+a*dt);x+=u*dt;}o.redraw();});}};

/* Collisions & momentum */
A.collisions={title:"Collisions & conservation of momentum",help:"Two trolleys collide. Total momentum is the same before and after. In an elastic collision kinetic energy is also conserved; when they stick, some is transferred to heat and sound.",
init(el){const o=canvas(el,240);const v=controls(el,[{id:"m1",label:"Mass A (kg)",min:1,max:10,step:0.5,value:2},{id:"u1",label:"Velocity A (m/s)",min:-5,max:8,step:0.5,value:4},{id:"m2",label:"Mass B (kg)",min:1,max:10,step:0.5,value:3},{id:"u2",label:"Velocity B (m/s)",min:-8,max:5,step:0.5,value:-1},{id:"t",label:"Type",options:[["stick","Stick together (inelastic)"],["el","Elastic (bounce)"]],value:"stick"}],()=>reset());const r=readout(el);let xa,xb,va,vb,hit;
function reset(){xa=o.W*0.25;xb=o.W*0.7;va=v.u1;vb=v.u2;hit=false;}
buttons(el,[["↺ Run again",reset,"coral"]]);
o.redraw=()=>{clear(o);const ctx=o.ctx;line(ctx,0,o.H-50,o.W,o.H-50,C.g,2);const wa=30+v.m1*6,wb=30+v.m2*6;ctx.fillStyle=C.coral;ctx.fillRect(xa-wa/2,o.H-50-40,wa,40);ctx.fillStyle=C.blue;ctx.fillRect(xb-wb/2,o.H-50-40,wb,40);text(ctx,"A",xa,o.H-64,"#fff","center",B);text(ctx,"B",xb,o.H-64,"#fff","center",B);
 const {m1,u1,m2,u2}=v;const p=m1*u1+m2*u2;let v1,v2;if(v.t==="stick"){v1=v2=p/(m1+m2);}else{v1=((m1-m2)*u1+2*m2*u2)/(m1+m2);v2=((m2-m1)*u2+2*m1*u1)/(m1+m2);}const KE0=0.5*m1*u1*u1+0.5*m2*u2*u2,KE1=0.5*m1*v1*v1+0.5*m2*v2*v2;
 r.innerText=`Before: p = ${m1}×${u1} + ${m2}×${u2} = ${r3(p)} kg m/s, KE = ${r3(KE0)} J\nAfter: vA = ${r3(v1)}, vB = ${r3(v2)} m/s, p = ${r3(m1*v1+m2*v2)} kg m/s (conserved), KE = ${r3(KE1)} J${KE1<KE0-0.01?` (${r3(KE0-KE1)} J lost to heat/sound)`:""}`;};
loop(o,dt=>{const s=dt*30;xa+=va*s;xb+=vb*s;const wa=30+v.m1*6,wb=30+v.m2*6;if(!hit&&xb-xa<=(wa+wb)/2){hit=true;const {m1,m2}=v;const p=m1*va+m2*vb;if(v.t==="stick"){va=vb=p/(m1+m2);}else{const n1=((m1-m2)*va+2*m2*vb)/(m1+m2),n2=((m2-m1)*vb+2*m1*va)/(m1+m2);va=n1;vb=n2;}}if(hit&&v.t==="stick")xb=xa+(wa+wb)/2;if(xa<-100||xb>o.W+100||xa>o.W+100||xb<-100){}o.redraw();});reset();}};

/* Stopping distance */
A.stopping={title:"Stopping distance = thinking + braking",help:"Thinking distance depends on speed and reaction time. Braking distance rises with the square of speed and is longer on wet or icy roads.",
init(el){const o=canvas(el,250);const v=controls(el,[{id:"s",label:"Speed (mph)",min:10,max:70,step:5,value:40},{id:"rt",label:"Reaction time (s)",min:0.3,max:2,step:0.1,value:0.7},{id:"road",label:"Road",options:[["1","Dry"],["1.8","Wet"],["5","Icy"]],value:"1"}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const ctx=o.ctx;const ms=v.s*0.447;const th=ms*v.rt,br=ms*ms/(2*6.5)*(+v.road);const tot=th+br;const sc=(o.W-80)/Math.max(tot,120);
 ctx.fillStyle="#5d6266";ctx.fillRect(0,o.H/2-30,o.W,60);for(let i=0;i<o.W;i+=40)ctx.fillRect(0,0,0,0);ctx.fillStyle="#fff";for(let i=0;i<o.W;i+=50)ctx.fillRect(i,o.H/2-2,25,4);
 ctx.fillStyle="rgba(242,173,75,.8)";ctx.fillRect(40,o.H/2-26,th*sc,20);ctx.fillStyle="rgba(229,72,77,.8)";ctx.fillRect(40+th*sc,o.H/2-26,br*sc,20);text(ctx,`thinking ${th.toFixed(0)} m`,40,o.H/2+50,C.amber,"left",B);text(ctx,`braking ${br.toFixed(0)} m`,40+th*sc,o.H/2+70,"#e5484d","left",B);
 ctx.fillStyle=C.blue;ctx.fillRect(40+tot*sc-30,o.H/2,30,18);
 r.innerText=`At ${v.s} mph (${ms.toFixed(1)} m/s): thinking ${th.toFixed(1)} m + braking ${br.toFixed(1)} m = ${tot.toFixed(1)} m (≈ ${(tot/4.5).toFixed(0)} car lengths)\nDouble the speed → 4× the braking distance (work done by brakes = KE = ½mv²).`;};o.redraw();}};

/* Hooke's law & stress–strain */
A.hooke={title:"Hooke's law & elastic limit",help:"Hang masses on the spring. Extension is proportional to force up to the limit of proportionality; beyond the elastic limit it won't go back to its original length.",
init(el){const o=canvas(el,290);const v=controls(el,[{id:"F",label:"Force (N)",min:0,max:12,step:0.5,value:4},{id:"k",label:"Spring constant k (N/m)",min:20,max:100,step:5,value:50}],()=>o.redraw());const r=readout(el);
const ext=(F,k)=>{const lp=8;return F<=lp?F/k:lp/k+(F-lp)*(F-lp)*0.004+(F-lp)/k*1.5;};
o.redraw=()=>{clear(o);const ctx=o.ctx;const x=ext(v.F,v.k);const L=60+x*800;const sx=90;line(ctx,40,20,140,20,C.g,5);ctx.strokeStyle=C.g;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(sx,20);for(let i=0;i<=20;i++)ctx.lineTo(sx+(i%2?12:-12)*(i>0&&i<20?1:0),20+L*i/20);ctx.stroke();ctx.fillStyle=C.coral;ctx.fillRect(sx-18,20+L,36,30);text(ctx,`${v.F} N`,sx,20+L+20,"#fff","center","700 11px Inter");
 const sub={ctx,W:o.W*0.6,H:o.H};ctx.save();ctx.translate(o.W*0.4,0);const P=plot(sub,0,12,0,0.45,44);P.axes("force / N","extension / m",[2,0.1]);P.fn(F=>ext(F,v.k),C.coral,2.5,0,12);P.dot(v.F,x,C.g,6);line(ctx,P.X(8),P.Y(0),P.X(8),P.Y(0.45),C.purple,1,[4,4]);text(ctx,"limit of proportionality",P.X(8)-6,P.Y(0.33),C.purple,"right",SM);ctx.restore();
 r.innerText=`Extension = ${x.toFixed(3)} m. ${v.F<=8?`Hooke's law: F = kx → x = ${v.F}/${v.k} = ${(v.F/v.k).toFixed(3)} m. Elastic energy = ½kx² = ${(0.5*v.k*x*x).toFixed(3)} J`:"Past the limit of proportionality: no longer a straight line, and it may not return to its original length."}\nA-level: stress = F/A, strain = ΔL/L, Young modulus = stress/strain (gradient of the linear section).`;};o.redraw();}};

/* Energy transfers: skate ramp */
A.energyswap={title:"Energy stores: GPE ↔ KE",help:"A skater on a ramp swaps gravitational potential energy and kinetic energy. With friction, some energy is dissipated as heat each pass, so they don't climb as high.",
init(el){const o=canvas(el,290);const v=controls(el,[{id:"m",label:"Mass (kg)",min:20,max:100,step:5,value:60},{id:"h",label:"Start height (m)",min:1,max:8,step:0.5,value:5},{id:"f",label:"Friction",min:0,max:0.3,step:0.02,value:0.04}],()=>{t=0;});const r=readout(el);let t=0;
o.redraw=()=>{clear(o);const ctx=o.ctx;const g=9.8,Amp=Math.exp(-v.f*t),x=Amp*Math.cos(1.6*t);const W=o.W*0.6,X=s=>20+W/2+s*W/2,Y=hh=>o.H-30-hh*(o.H-60)/8,hg=s=>v.h*s*s;
 ctx.strokeStyle=C.g;ctx.lineWidth=3;ctx.beginPath();for(let s=-1;s<=1.001;s+=0.02)s===-1?ctx.moveTo(X(s),Y(hg(s))):ctx.lineTo(X(s),Y(hg(s)));ctx.stroke();dot(ctx,X(x),Y(hg(x))-10,C.coral,10);
 const tot=v.m*g*v.h,gpe=v.m*g*hg(x),lost=tot*(1-Amp*Amp),ke=Math.max(0,tot-gpe-lost);const bx=o.W*0.68,bw=40,bh=o.H-70;
 [[gpe,C.blue,"GPE"],[ke,C.coral,"KE"],[lost,C.amber,"heat"]].forEach(([e,c,l],i)=>{const hh=bh*e/tot;ctx.fillStyle=c;ctx.fillRect(bx+i*(bw+14),o.H-30-hh,bw,hh);ctx.strokeStyle=C.grid;ctx.strokeRect(bx+i*(bw+14),o.H-30-bh,bw,bh);text(ctx,l,bx+i*(bw+14)+bw/2,o.H-12,c,"center",SM);});
 r.innerText=`GPE = mgh = ${gpe.toFixed(0)} J · KE = ${ke.toFixed(0)} J · dissipated = ${lost.toFixed(0)} J · total = ${tot.toFixed(0)} J (conserved)\nAt the bottom with no friction: ½mv² = mgh → v = √(2gh) = ${Math.sqrt(2*g*v.h).toFixed(1)} m/s`;};
loop(o,dt=>{t+=dt;if(Math.exp(-v.f*t)<0.05)t=0;o.redraw();});}};

/* Energy resources mix */
const RES={coal:[1,820,"✗"],gas:[1,490,"✗"],nuclear:[1,12,"✓ (but waste)"],wind:[0.35,11,"✓"],solar:[0.15,45,"✓"],hydro:[0.8,24,"✓"]};
A.energymix={title:"Energy resources: reliability vs emissions",help:"Build a power mix. Fossil fuels are reliable but emit CO₂; renewables don't run out and emit little but depend on weather (except hydro).",
init(el){const o=canvas(el,260);const v=controls(el,Object.keys(RES).map(k=>({id:k,label:k[0].toUpperCase()+k.slice(1)+" (%)",min:0,max:60,step:5,value:{coal:5,gas:35,nuclear:15,wind:25,solar:10,hydro:10}[k]})),()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const ctx=o.ctx;const ks=Object.keys(RES);const tot=ks.reduce((a,k)=>a+v[k],0)||1;let x=20;const cols={coal:"#444",gas:"#e07b39",nuclear:"#7b5ea7",wind:"#7fb8de",solar:"#f2c94c",hydro:"#2f6fd6"};
 ks.forEach(k=>{const w=(o.W-40)*v[k]/tot;ctx.fillStyle=cols[k];ctx.fillRect(x,40,w,40);if(w>40)text(ctx,k,x+w/2,65,"#fff","center","700 11px Inter");x+=w;});
 const co2=ks.reduce((a,k)=>a+v[k]/tot*RES[k][1],0),rel=ks.reduce((a,k)=>a+v[k]/tot*RES[k][0],0);
 const bar=(y,lab,val,max,c)=>{text(ctx,lab,20,y+14,C.ink,"left",B);ctx.fillStyle=C.grid;ctx.fillRect(220,y,o.W-260,18);ctx.fillStyle=c;ctx.fillRect(220,y,(o.W-260)*Math.min(1,val/max),18);};
 bar(120,`CO₂: ${co2.toFixed(0)} g/kWh`,co2,820,"#e5484d");bar(160,`Reliability: ${(rel*100).toFixed(0)}%`,rel,1,C.ok);
 r.innerText=`Mix total ${tot}% (shares rescaled to 100%). Lower CO₂ usually means more weather-dependent supply, so a reliable backup (nuclear, gas, hydro, storage) is needed.\nThink: cost, reliability, pollution, land use, whether it runs out.`;};o.redraw();}};

/* EM spectrum */
const EM=[["Radio",1e3,"TV, radio, communications","Low risk"],["Microwaves",1e-2,"Cooking, satellites, mobile phones","Internal heating"],["Infrared",1e-5,"Heaters, thermal cameras, remotes","Skin burns"],["Visible",5e-7,"Seeing, fibre optics, photography","Bright light can damage eyes"],["Ultraviolet",1e-8,"Sun tanning, security marks, sterilising","Skin cancer, eye damage"],["X-rays",1e-10,"Medical imaging, airport security","Ionising: cell mutation, cancer"],["Gamma",1e-12,"Sterilising, cancer treatment, tracers","Ionising: cell mutation, cancer"]];
A.emspectrum={title:"The electromagnetic spectrum",help:"Slide across the spectrum. All EM waves travel at 3 × 10⁸ m/s in a vacuum; shorter wavelength means higher frequency and more energy per photon.",
init(el){const o=canvas(el,220);const v=controls(el,[{id:"i",label:"Region",min:0,max:6,step:1,value:3,fmt:i=>EM[i][0]}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const ctx=o.ctx;const w=(o.W-40)/7;const cols=["#c9b8e8","#b0c8ef","#f3b2a6","linear","#b48ce0","#9aa7b8","#6f7d8c"];EM.forEach((e,i)=>{if(i===3){const g=ctx.createLinearGradient(20+i*w,0,20+(i+1)*w,0);["red","orange","yellow","green","blue","indigo","violet"].forEach((c,k)=>g.addColorStop(k/6,c));ctx.fillStyle=g;}else ctx.fillStyle=cols[i];ctx.fillRect(20+i*w,30,w-2,50);text(ctx,e[0],20+i*w+w/2,100,i===v.i?C.coralD:C.ink,"center",i===v.i?"700 13px Inter":SM);});
 ctx.strokeStyle=C.coralD;ctx.lineWidth=3;ctx.strokeRect(20+v.i*w,28,w-2,54);const lam=EM[v.i][1];const k=Math.max(1,Math.min(40,6+v.i*5));ctx.strokeStyle=C.g;ctx.lineWidth=2;ctx.beginPath();for(let x=0;x<o.W-40;x+=1)ctx.lineTo(20+x,170+20*Math.sin(x/(o.W-40)*k*2*Math.PI));ctx.stroke();
 text(ctx,"← longer wavelength, lower frequency",20,140,C.muted,"left",SM);text(ctx,"shorter wavelength, higher frequency →",o.W-20,140,C.muted,"right",SM);
 const e=EM[v.i];r.innerText=`${e[0]}: wavelength ~${lam.toExponential(0)} m, frequency ~${(3e8/lam).toExponential(0)} Hz\nUses: ${e[2]}. Dangers: ${e[3]}.`;};o.redraw();}};

/* Refraction, TIR & lenses */
A.refraction={title:"Refraction & total internal reflection",help:"Light bends towards the normal entering a denser material. Going from glass to air above the critical angle, it reflects completely (total internal reflection).",
init(el){const o=canvas(el,300);const v=controls(el,[{id:"dir",label:"Direction",options:[["in","Air → glass"],["out","Glass → air"]],value:"out"},{id:"a",label:"Angle of incidence",min:0,max:85,step:1,value:35,unit:"°"},{id:"n",label:"Refractive index n",min:1.1,max:2.4,step:0.05,value:1.5}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const ctx=o.ctx;const cx=o.W/2,cy=o.H/2;ctx.fillStyle="rgba(127,184,222,.25)";ctx.fillRect(0,cy,o.W,o.H-cy);text(ctx,v.dir==="in"?"air":"glass",10,cy-10,C.muted,"left",SM);text(ctx,v.dir==="in"?"glass":"air",10,cy+20,C.muted,"left",SM);
 if(v.dir==="out"){ctx.fillStyle="#fbfcfb";ctx.fillRect(0,cy,o.W,o.H-cy);ctx.fillStyle="rgba(127,184,222,.25)";ctx.fillRect(0,0,o.W,cy);}
 line(ctx,cx,20,cx,o.H-20,C.muted,1,[5,4]);const a=v.a*Math.PI/180,L=130;const n1=v.dir==="in"?1:v.n,n2=v.dir==="in"?v.n:1;line(ctx,cx-L*Math.sin(a),cy-L*Math.cos(a),cx,cy,"#e5484d",3);
 const s=n1*Math.sin(a)/n2;const crit=v.dir==="out"?Math.asin(1/v.n)*180/Math.PI:null;
 if(s<=1){const b=Math.asin(s);line(ctx,cx,cy,cx+L*Math.sin(b),cy+L*Math.cos(b),"#e5484d",3);line(ctx,cx,cy,cx+L*Math.sin(a),cy-L*Math.cos(a),"rgba(229,72,77,.25)",2);r.innerText=`n₁ sin θ₁ = n₂ sin θ₂ → ${n1.toFixed(2)} × sin ${v.a}° = ${n2.toFixed(2)} × sin θ₂ → θ₂ = ${(b*180/Math.PI).toFixed(1)}°\n${v.dir==="in"?"Bends towards the normal (slows down).":`Bends away from the normal. Critical angle = sin⁻¹(1/n) = ${crit.toFixed(1)}°.`}`;}
 else{line(ctx,cx,cy,cx+L*Math.sin(a),cy-L*Math.cos(a),"#e5484d",3);r.innerText=`Angle ${v.a}° > critical angle ${crit.toFixed(1)}°: total internal reflection. All the light reflects back into the glass.\nUsed in optical fibres and endoscopes.`;}};o.redraw();}};

/* Penetrating power */
A.penetration={title:"Alpha, beta & gamma: penetration and ionisation",help:"Choose a source. Alpha is stopped by paper, beta by a few mm of aluminium, gamma is only reduced by thick lead.",
init(el){const o=canvas(el,250);const v=controls(el,[{id:"t",label:"Radiation",options:[["a","Alpha (He nucleus)"],["b","Beta (fast electron)"],["g","Gamma (EM wave)"]],value:"b"}],()=>{ps=[];});const r=readout(el);let ps=[];
const stop={a:1,b:2,g:4};const X=[o.W*0.35,o.W*0.55,o.W*0.75];
o.redraw=()=>{clear(o);const ctx=o.ctx;[["paper","#f3efe4",6],["aluminium","#c9ced3",16],["lead","#6e7681",30]].forEach(([l,c,w],i)=>{ctx.fillStyle=c;ctx.fillRect(X[i],30,w,o.H-60);text(ctx,l,X[i]+w/2,22,C.ink,"center",SM);});
 ctx.fillStyle="#555";ctx.fillRect(20,o.H/2-20,30,40);ps.forEach(p=>{if(v.t==="g"){ctx.strokeStyle="#7b5ea7";ctx.lineWidth=2;ctx.beginPath();for(let k=0;k<20;k++)ctx.lineTo(p.x-k*2,p.y+5*Math.sin((p.x-k*2)/4));ctx.stroke();}else dot(ctx,p.x,p.y,v.t==="a"?"#e5484d":C.blue,v.t==="a"?6:3);});
 r.innerText={a:"Alpha: 2 protons + 2 neutrons. Strongly ionising, range a few cm in air, stopped by paper or skin. Most dangerous inside the body.",b:"Beta: a fast electron from the nucleus (neutron → proton + electron). Moderately ionising, stopped by ~3 mm aluminium.",g:"Gamma: high-frequency EM radiation. Weakly ionising, very penetrating; reduced (not fully stopped) by thick lead or concrete."}[v.t];};
loop(o,dt=>{if(Math.random()<dt*12)ps.push({x:50,y:o.H/2+rnd(-15,15),alive:true});const lim=v.t==="a"?X[0]:v.t==="b"?X[1]:o.W+50;ps.forEach(p=>{p.x+=(v.t==="a"?120:240)*dt;if(v.t==="g"&&p.x>X[2]&&Math.random()<dt*2)p.x=o.W+60;});ps=ps.filter(p=>p.x<lim&&p.x<o.W+20);o.redraw();});}};

/* Fission chain reaction */
A.chainreaction={title:"Nuclear fission & chain reactions",help:"A neutron splits a U-235 nucleus, releasing energy and 2–3 more neutrons. Control rods absorb neutrons to keep the reaction steady.",
init(el){const o=canvas(el,290);const v=controls(el,[{id:"rods",label:"Control rods inserted",min:0,max:10,step:1,value:4}],()=>{});const r=readout(el);let U=[],N=[],fis=0;
function reset(){U=[];N=[];fis=0;for(let i=0;i<90;i++)U.push({x:rnd(40,o.W-40),y:rnd(30,o.H-30),split:false,t:0});N.push({x:20,y:o.H/2,vx:200,vy:rnd(-30,30)});}
buttons(el,[["↺ Fire a neutron",reset,"coral"]]);
o.redraw=()=>{clear(o);const ctx=o.ctx;const nr=v.rods;for(let i=0;i<nr;i++){ctx.fillStyle="rgba(80,80,80,.5)";ctx.fillRect(40+i*(o.W-80)/10,0,10,o.H*0.85);}
 U.forEach(u=>{if(!u.split)dot(ctx,u.x,u.y,"#3aa676",6);else if(u.t<0.6){dot(ctx,u.x-u.t*30,u.y,"#f2ad4b",4);dot(ctx,u.x+u.t*30,u.y,"#f2ad4b",4);ctx.strokeStyle=`rgba(255,180,0,${1-u.t/0.6})`;ctx.beginPath();ctx.arc(u.x,u.y,u.t*60,0,7);ctx.stroke();}});
 N.forEach(n=>dot(ctx,n.x,n.y,C.blue,2.5));r.innerText=`Fissions: ${fis}. Free neutrons: ${N.length}.\n${nr>=7?"Lots of rods: too many neutrons absorbed, the reaction dies out.":nr<=2?"Few rods: each fission causes more than one more: uncontrolled chain reaction.":"About one neutron per fission goes on to cause another: steady (critical) reaction."}`;};
loop(o,dt=>{N.forEach(n=>{n.x+=n.vx*dt;n.y+=n.vy*dt;});N=N.filter(n=>{if(n.x<0||n.x>o.W||n.y<0||n.y>o.H)return false;for(let i=0;i<v.rods;i++){const rx=40+i*(o.W-80)/10;if(n.x>rx&&n.x<rx+10&&n.y<o.H*0.85)return false;}
  for(const u of U){if(!u.split&&Math.hypot(n.x-u.x,n.y-u.y)<7){u.split=true;fis++;for(let k=0;k<2+(Math.random()<.5);k++){const a=rnd(0,7);N.push({x:u.x,y:u.y,vx:Math.cos(a)*180,vy:Math.sin(a)*180});}return false;}}return true;});
 U.forEach(u=>{if(u.split)u.t+=dt;});if(N.length>300)N.length=300;o.redraw();});reset();}};

/* Orbits & circular motion */
A.orbit={title:"Orbits & circular motion",help:"Gravity provides the centripetal force. Launch speed decides the path: too slow and it falls; just right gives a circle; faster gives an ellipse; very fast escapes.",
init(el){const o=canvas(el,320);const v=controls(el,[{id:"s",label:"Launch speed (× circular speed)",min:0.5,max:1.6,step:0.02,value:1},{id:"r",label:"Orbit radius",min:0.4,max:1,step:0.05,value:0.7}],()=>reset());const r=readout(el);let p,u,tr;
function reset(){const R=v.r*(o.H/2-20);p=[R,0];u=[0,Math.sqrt(4000/R)*v.s];tr=[];}
o.redraw=()=>{clear(o);const ctx=o.ctx;const cx=o.W/2,cy=o.H/2;const g=ctx.createRadialGradient(cx-6,cy-6,2,cx,cy,22);g.addColorStop(0,"#9cd3ff");g.addColorStop(1,"#2f6fd6");ctx.fillStyle=g;ctx.beginPath();ctx.arc(cx,cy,22,0,7);ctx.fill();
 ctx.strokeStyle="rgba(239,132,112,.6)";ctx.lineWidth=1.5;ctx.beginPath();tr.forEach((q,i)=>i?ctx.lineTo(cx+q[0],cy-q[1]):ctx.moveTo(cx+q[0],cy-q[1]));ctx.stroke();dot(ctx,cx+p[0],cy-p[1],C.coralD,6);
 const d=Math.hypot(...p);arrow(ctx,cx+p[0],cy-p[1],cx+p[0]-p[0]/d*40,cy-p[1]+p[1]/d*40,C.purple);
 r.innerText=`${v.s<0.95?"Too slow: falls inwards (spirals to a lower orbit or crashes).":v.s<1.05?"Circular orbit: speed constant, velocity always changing direction, so it is accelerating towards the centre.":v.s<1.41?"Elliptical orbit: fastest when closest.":"Faster than escape speed (√2 × circular): it leaves orbit."}\nPurple arrow: gravitational (centripetal) force. F = mv²/r; for orbits GMm/r² = mv²/r → v = √(GM/r).`;};
loop(o,dt=>{for(let k=0;k<6;k++){const h=dt/6;const d=Math.hypot(...p);if(d<22)return reset();const a=-4000/(d*d);u[0]+=a*p[0]/d*h*8;u[1]+=a*p[1]/d*h*8;p[0]+=u[0]*h*8;p[1]+=u[1]*h*8;}tr.push([...p]);if(tr.length>500)tr.shift();if(Math.hypot(...p)>o.W)reset();o.redraw();});reset();}};

/* Series and parallel circuits */
A.circuit={title:"Series & parallel circuits",help:"Compare how current and potential difference behave. In series the current is the same everywhere and p.d. is shared. In parallel each branch gets the full p.d. and the currents add up.",
init(el){const o=canvas(el,290);const v=controls(el,[{id:"t",label:"Circuit",options:[["s","Series"],["p","Parallel"],["div","Potential divider"]],value:"p"},{id:"V",label:"Battery (V)",min:1,max:12,step:0.5,value:6},{id:"r1",label:"R₁ (Ω)",min:1,max:30,step:1,value:10},{id:"r2",label:"R₂ (Ω)",min:1,max:30,step:1,value:20}],()=>o.redraw());const r=readout(el);let t=0;
o.redraw=()=>{clear(o);const ctx=o.ctx;const {V,r1,r2}=v;const L=60,R=o.W-(v.t==="p"?130:60),T=50,Bt=o.H-50;ctx.strokeStyle=C.ink;ctx.lineWidth=2;const res=(x,y,lab,vert)=>{ctx.fillStyle="#fff";vert?ctx.fillRect(x-10,y-25,20,50):ctx.fillRect(x-25,y-10,50,20);ctx.strokeStyle=C.ink;vert?ctx.strokeRect(x-10,y-25,20,50):ctx.strokeRect(x-25,y-10,50,20);text(ctx,lab,x+(vert?16:0),y+(vert?4:-16),C.ink,vert?"left":"center",SM);};
 ctx.beginPath();ctx.moveTo(L,T);ctx.lineTo(R,T);ctx.lineTo(R,Bt);ctx.lineTo(L,Bt);ctx.closePath();ctx.stroke();line(ctx,L-12,o.H/2-6,L+12,o.H/2-6,C.ink,3);line(ctx,L-6,o.H/2+6,L+6,o.H/2+6,C.ink,3);ctx.fillStyle="#fff";ctx.fillRect(L-3,o.H/2-4,6,8);text(ctx,`${V} V`,L-16,o.H/2+4,C.ink,"right",B);
 let I,I1,I2,V1,V2,Rt;if(v.t==="p"){Rt=1/(1/r1+1/r2);I1=V/r1;I2=V/r2;I=I1+I2;V1=V2=V;line(ctx,o.W*0.45,T,o.W*0.45,Bt,C.ink,2);res(o.W*0.45,o.H/2,`R₁ ${r1}Ω: ${r2&&I1.toFixed(2)} A`,true);res(R,o.H/2,`R₂ ${r2}Ω: ${I2.toFixed(2)} A`,true);}
 else{Rt=r1+r2;I=I1=I2=V/Rt;V1=I*r1;V2=I*r2;res(o.W*0.4,T,`R₁ ${r1}Ω: ${V1.toFixed(2)} V`);res(o.W*0.7,T,`R₂ ${r2}Ω: ${V2.toFixed(2)} V`);}
 for(let k=0;k<14;k++){const s=((t*I*0.15+k/14)%1);const per=2*(R-L)+2*(Bt-T);let d=s*per;let x,y;if(d<R-L){x=L+d;y=T;}else if((d-=R-L)<Bt-T){x=R;y=T+d;}else if((d-=Bt-T)<R-L){x=R-d;y=Bt;}else{d-=R-L;x=L;y=Bt-d;}dot(ctx,x,y,C.coral,3);}
 r.innerText=v.t==="p"?`Parallel: total R = 1/(1/${r1} + 1/${r2}) = ${Rt.toFixed(2)} Ω (less than either). I = ${I.toFixed(2)} A = ${I1.toFixed(2)} + ${I2.toFixed(2)}; each resistor has the full ${V} V.`:v.t==="s"?`Series: total R = ${r1} + ${r2} = ${Rt} Ω, I = ${I.toFixed(2)} A everywhere. p.d. shared: ${V1.toFixed(2)} V + ${V2.toFixed(2)} V = ${V} V.`:`Potential divider: Vout across R₂ = Vin × R₂/(R₁ + R₂) = ${V} × ${r2}/${r1+r2} = ${V2.toFixed(2)} V. Swap R₂ for a thermistor or LDR to make a sensor.`;};
loop(o,dt=>{t+=dt;o.redraw();});}};

/* Transformers & National Grid */
A.transformer={title:"Transformers & the National Grid",help:"Step-up transformers raise the voltage so the current in the cables is lower. Power lost as heat is I²R, so halving the current quarters the losses.",
init(el){const o=canvas(el,260);const v=controls(el,[{id:"np",label:"Primary turns",min:50,max:500,step:10,value:100},{id:"ns",label:"Secondary turns",min:50,max:5000,step:50,value:2000},{id:"P",label:"Power sent (kW)",min:10,max:1000,step:10,value:500}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const ctx=o.ctx;const Vp=25000,Vs=Vp*v.ns/v.np,P=v.P*1000,I=P/Vs,Rc=5,loss=I*I*Rc;ctx.strokeStyle="#888";ctx.lineWidth=12;ctx.strokeRect(o.W/2-70,40,140,o.H-90);
 const coil=(x,n,col)=>{ctx.strokeStyle=col;ctx.lineWidth=2;const k=Math.min(30,Math.max(3,Math.round(n/40)));for(let i=0;i<k;i++){const y=55+i*(o.H-120)/k;ctx.beginPath();ctx.ellipse(x,y,16,5,0,0,7);ctx.stroke();}};coil(o.W/2-70,v.np,C.coral);coil(o.W/2+70,v.ns,C.blue);
 text(ctx,`${v.np} turns, ${(Vp/1000).toFixed(0)} kV`,o.W/2-90,o.H-16,C.coralD,"right",SM);text(ctx,`${v.ns} turns, ${(Vs/1000).toFixed(0)} kV`,o.W/2+90,o.H-16,C.blue,"left",SM);
 r.innerText=`Vs/Vp = Ns/Np → Vs = 25 kV × ${v.ns}/${v.np} = ${(Vs/1000).toFixed(0)} kV (${v.ns>v.np?"step-up":"step-down"})\nCable current I = P/V = ${I.toFixed(1)} A; heat lost in 5 Ω of cable = I²R = ${(loss/1000).toFixed(1)} kW (${(100*loss/P).toFixed(2)}% of the power)`;};o.redraw();}};

/* Electric fields */
A.efield={title:"Electric field lines",help:"Drag the charges. Field lines point the way a positive charge would be pushed: out of + and into −. Closer lines mean a stronger field.",
init(el){const o=canvas(el,320);const v=controls(el,[{id:"q2",label:"Second charge",options:[["-1","Negative (−)"],["1","Positive (+)"],["0","None"]],value:"-1"},{id:"plates",label:"Show",options:[["0","Point charges"],["1","Parallel plates (uniform field)"]],value:"0"}],()=>o.redraw());const r=readout(el);const Q=[[0.35,0.5,1],[0.65,0.5,-1]];
o.redraw=()=>{clear(o);const ctx=o.ctx;if(v.plates==="1"){line(ctx,60,40,60,o.H-40,"#e5484d",6);line(ctx,o.W-60,40,o.W-60,o.H-40,C.blue,6);for(let y=55;y<o.H-40;y+=30)arrow(ctx,70,y,o.W-70,y,C.g3);text(ctx,"+",45,o.H/2,"#e5484d","center",BIG);text(ctx,"−",o.W-45,o.H/2,C.blue,"center",BIG);r.innerText="Uniform field between parallel plates: equally spaced parallel lines. E = V/d (V/m). A charge feels the same force F = EQ anywhere between them.";return;}
 Q[1][2]=+v.q2;const qs=Q.filter(q=>q[2]!==0).map(q=>[q[0]*o.W,q[1]*o.H,q[2]]);const E=(x,y)=>{let ex=0,ey=0;qs.forEach(([qx,qy,q])=>{const dx=x-qx,dy=y-qy,d=Math.hypot(dx,dy)+1;ex+=q*dx/d**3;ey+=q*dy/d**3;});return[ex,ey];};
 qs.filter(q=>q[2]>0||qs.every(z=>z[2]<0)).forEach(([qx,qy,q])=>{for(let k=0;k<16;k++){let x=qx+14*Math.cos(k*Math.PI/8),y=qy+14*Math.sin(k*Math.PI/8);ctx.strokeStyle=C.g3;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(x,y);for(let s=0;s<400;s++){const [ex,ey]=E(x,y);const m=Math.hypot(ex,ey)||1;const sg=q>0?1:-1;x+=sg*ex/m*3;y+=sg*ey/m*3;ctx.lineTo(x,y);if(x<0||y<0||x>o.W||y>o.H||qs.some(z=>z!==undefined&&Math.hypot(x-z[0],y-z[1])<10&&z[2]*q<0))break;}ctx.stroke();}});
 qs.forEach(([x,y,q])=>{dot(ctx,x,y,q>0?"#e5484d":C.blue,14);text(ctx,q>0?"+":"−",x,y+6,"#fff","center",BIG);});
 r.innerText=`${v.q2==="-1"?"Opposite charges: lines go from + to −, and they attract.":v.q2==="1"?"Like charges: lines push apart, there's a neutral point between them, and they repel.":"Single charge: radial field; strength ∝ 1/r²."}\nCoulomb: F = kQq/r². Field strength E = F/q.`;};
drag(o,()=>Q.map(q=>[q[0]*o.W,q[1]*o.H]),(i,x,y)=>{Q[i][0]=x/o.W;Q[i][1]=y/o.H;},20);o.redraw();}};

/* Motor effect */
A.motor={title:"The motor effect: F = BIL",help:"A current-carrying wire in a magnetic field feels a force. Use Fleming's left-hand rule: First finger = Field, seCond finger = Current, thuMb = Motion.",
init(el){const o=canvas(el,270);const v=controls(el,[{id:"B",label:"Field strength B (T)",min:0,max:1,step:0.05,value:0.4},{id:"I",label:"Current I (A)",min:-5,max:5,step:0.5,value:3},{id:"L",label:"Length in field (m)",min:0.05,max:0.5,step:0.05,value:0.2}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const ctx=o.ctx;ctx.fillStyle="#e5484d";ctx.fillRect(30,40,70,o.H-80);text(ctx,"N",65,o.H/2+6,"#fff","center",BIG);ctx.fillStyle=C.blue;ctx.fillRect(o.W-100,40,70,o.H-80);text(ctx,"S",o.W-65,o.H/2+6,"#fff","center",BIG);
 for(let y=55;y<o.H-40;y+=28)arrow(ctx,105,y,o.W-105,y,"rgba(61,134,112,.35)");const F=v.B*v.I*v.L;const cx=o.W/2,cy=o.H/2;
 ctx.fillStyle="#fff";ctx.beginPath();ctx.arc(cx,cy,18,0,7);ctx.fill();ctx.strokeStyle=C.ink;ctx.lineWidth=2;ctx.stroke();if(v.I>0){line(ctx,cx-9,cy-9,cx+9,cy+9,C.ink,2);line(ctx,cx-9,cy+9,cx+9,cy-9,C.ink,2);}else if(v.I<0)dot(ctx,cx,cy,C.ink,4);
 if(F)arrow(ctx,cx,cy+(F>0?-22:22),cx,cy+(F>0?-22-F*200:22-F*200),C.coralD);
 r.innerText=`F = BIL = ${v.B} × ${Math.abs(v.I)} × ${v.L} = ${Math.abs(F).toFixed(3)} N ${F>0?"upwards":F<0?"downwards":""}\nCurrent ${v.I>0?"into the page (⊗)":v.I<0?"out of the page (⊙)":"zero"}. Reverse the current or the field and the force reverses. This is how electric motors turn.`;};o.redraw();}};

/* Electromagnetic induction */
A.induction={title:"Electromagnetic induction (Faraday & Lenz)",help:"Move the magnet into and out of the coil. A changing magnetic flux induces an emf. Faster movement or more turns gives a bigger emf. The induced current opposes the change (Lenz).",
init(el){const o=canvas(el,280);const v=controls(el,[{id:"N",label:"Turns on coil",min:10,max:200,step:10,value:100},{id:"sp",label:"Magnet speed",min:0,max:3,step:0.1,value:1.2}],()=>{});const r=readout(el);let t=0,hist=[];
o.redraw=()=>{clear(o);const ctx=o.ctx;const x=o.W*0.25+o.W*0.18*Math.sin(t*v.sp*2);const cx=o.W*0.55;for(let i=0;i<12;i++){ctx.strokeStyle="#c27a3a";ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(cx-50+i*9,o.H*0.35,6,40,0,0,7);ctx.stroke();}
 ctx.fillStyle="#e5484d";ctx.fillRect(x-60,o.H*0.35-14,60,28);ctx.fillStyle=C.blue;ctx.fillRect(x,o.H*0.35-14,60,28);text(ctx,"S",x-30,o.H*0.35+5,"#fff","center",B);text(ctx,"N",x+30,o.H*0.35+5,"#fff","center",B);
 const emf=v.N/100*v.sp*Math.cos(t*v.sp*2)*Math.exp(-Math.pow((x+60-(cx-50))/90,2))*3;hist.push(emf);if(hist.length>300)hist.shift();
 const gy=o.H*0.8;line(ctx,20,gy,o.W-20,gy,C.grid,1);ctx.strokeStyle=C.coral;ctx.lineWidth=2;ctx.beginPath();hist.forEach((e,i)=>i?ctx.lineTo(20+i*(o.W-40)/300,gy-e*15):ctx.moveTo(20,gy-e*15));ctx.stroke();text(ctx,"induced emf",22,gy-40,C.muted,"left",SM);
 r.innerText=`Induced emf now: ${emf.toFixed(2)} V (illustrative)\nε = NΔΦ/Δt: more turns, a stronger magnet or faster motion → bigger emf. No motion → no emf. Reversing direction reverses the emf.`;};
loop(o,dt=>{t+=dt;o.redraw();});}};

/* Density: float or sink */
const MAT=[["Cork",240],["Wood (oak)",700],["Ice",920],["Plastic (PVC)",1380],["Aluminium",2700],["Steel",7850]];
A.density={title:"Density: float or sink?",help:"An object floats if it is less dense than the liquid. Density = mass ÷ volume.",
init(el){const o=canvas(el,260);const v=controls(el,[{id:"m",label:"Material",options:MAT.map((x,i)=>[String(i),`${x[0]} (${x[1]} kg/m³)`]),value:"2"},{id:"l",label:"Liquid",options:[["1000","Water (1000)"],["800","Oil (800)"],["1030","Sea water (1030)"],["13600","Mercury (13600)"]],value:"1000"}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const ctx=o.ctx;const d=MAT[+v.m][1],L=+v.l;const surf=90;ctx.fillStyle="rgba(127,184,222,.35)";ctx.fillRect(40,surf,o.W-80,o.H-surf-20);ctx.strokeStyle=C.g;ctx.lineWidth=2;ctx.strokeRect(40,60,o.W-80,o.H-80);
 const s=60;const f=Math.min(1,d/L);const y=d<L?surf-s+s*f:o.H-20-s;ctx.fillStyle=["#c49a6c","#8a5a33","#e8f4fb","#ddd","#b8bec4","#6e7681"][+v.m];ctx.fillRect(o.W/2-s/2,y,s,s);ctx.strokeStyle=C.ink;ctx.strokeRect(o.W/2-s/2,y,s,s);
 r.innerText=d<L?`${MAT[+v.m][0]} (${d} kg/m³) is less dense than the liquid (${L} kg/m³): it floats with ${(f*100).toFixed(0)}% submerged.`:`${MAT[+v.m][0]} (${d} kg/m³) is denser than the liquid (${L} kg/m³): it sinks.`;};o.redraw();}};

/* Heating curve */
A.heatingcurve={title:"Heating curve: specific & latent heat",help:"Heat ice at a steady rate. The temperature rises in each state (specific heat capacity) but stays flat while it melts or boils (latent heat breaks the bonds).",
init(el){const o=canvas(el,290);const v=controls(el,[{id:"m",label:"Mass (kg)",min:0.1,max:1,step:0.1,value:0.5}],()=>{t=0;});const r=readout(el);let t=0;
const curve=E=>{const m=v.m;const e1=m*2100*20,e2=e1+m*334000,e3=e2+m*4200*100,e4=e3+m*2260000;if(E<e1)return[-20+E/(m*2100),"ice warming"];if(E<e2)return[0,"melting"];if(E<e3)return[(E-e2)/(m*4200),"water warming"];if(E<e4)return[100,"boiling"];return[100+(E-e4)/(m*2000),"steam warming"];};
o.redraw=()=>{clear(o);const m=v.m;const Emax=m*(2100*20+334000+4200*100+2260000+2000*20);const P=plot(o,0,Emax/1000,-30,130,44);P.axes("energy supplied / kJ","°C",[KIT.nice(Emax/1000),20]);P.fn(E=>curve(E*1000)[0],C.g3,1.5,0,Emax/1000);const E=Math.min(Emax,t*Emax/12);P.fn(x=>curve(x*1000)[0],C.coral,3,0,E/1000);const [T,s]=curve(E);P.dot(E/1000,T,C.g,6);
 r.innerText=`${s}: ${T.toFixed(0)} °C after ${(E/1000).toFixed(0)} kJ\nSpecific heat ΔE = mcΔθ; latent heat E = mL (L_fusion = 334 kJ/kg, L_vaporisation = 2260 kJ/kg). The flat sections are changes of state.`;};
loop(o,dt=>{t=Math.min(12,t+dt);o.redraw();});}};

/* Quark builder */
const QK={u:[2/3,"u"],d:[-1/3,"d"],s:[-1/3,"s"],ū:[-2/3,"ū"],"d̄":[1/3,"d̄"],"s̄":[1/3,"s̄"]};
const HAD={"uud":"proton","udd":"neutron","uds":"Λ (lambda)","uus":"Σ⁺","ud̄":"π⁺","dū":"π⁻","us̄":"K⁺","sū":"K⁻","uū":"π⁰"};
A.hadron={title:"Quarks: build a hadron",help:"Baryons are three quarks (qqq); mesons are a quark and an antiquark (qq̄). Charges add up to a whole number. Strange quarks give strangeness −1.",
init(el){const o=canvas(el,220);const opt=Object.keys(QK).map(k=>[k,k]).concat([["-","—"]]);const v=controls(el,[{id:"a",label:"Quark 1",options:opt,value:"u"},{id:"b",label:"Quark 2",options:opt,value:"u"},{id:"c",label:"Quark 3",options:opt,value:"d"}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const ctx=o.ctx;const qs=[v.a,v.b,v.c].filter(x=>x!=="-");const cols={u:"#e5484d",d:"#3aa676",s:C.blue,"ū":"#f5a3a5","d̄":"#a9dcc4","s̄":"#a9c3f0"};
 ctx.strokeStyle=C.g;ctx.lineWidth=2;ctx.beginPath();ctx.arc(o.W/2,o.H/2,80,0,7);ctx.stroke();qs.forEach((q,i)=>{const a=i*2*Math.PI/qs.length-Math.PI/2;dot(ctx,o.W/2+40*Math.cos(a),o.H/2+40*Math.sin(a),cols[q],20);text(ctx,q,o.W/2+40*Math.cos(a),o.H/2+40*Math.sin(a)+5,"#fff","center",BIG);});
 const ch=qs.reduce((s,q)=>s+QK[q][0],0);const anti=qs.filter(q=>q.length>1).length;const baryon=qs.length===3?(anti===0?1:anti===3?-1:NaN):qs.length===2&&anti===1?0:NaN;const S=qs.reduce((s,q)=>s+(q==="s"?-1:q==="s̄"?1:0),0);
 const key=qs.join("").replace(/(.)(.)(.)/,(m)=>m.split("").sort().join(""));const name=HAD[qs.join("")]||HAD[[...qs].sort().join("")]||"";
 const valid=isFinite(baryon)&&Math.abs(ch-Math.round(ch))<1e-9;
 r.innerText=valid?`${qs.length===3?"Baryon":"Meson"}${name?" = "+name:""}: charge ${Math.round(ch)>0?"+":""}${Math.round(ch)}, baryon number ${baryon}, strangeness ${S}`:`Not a valid hadron: use 3 quarks (or 3 antiquarks), or 1 quark + 1 antiquark.`;};o.redraw();}};

/* Photoelectric effect */
A.photoelectric={title:"The photoelectric effect",help:"Light hits a metal. Electrons are only emitted if each photon has enough energy (frequency above threshold). Brighter light gives more electrons, not faster ones.",
init(el){const o=canvas(el,280);const v=controls(el,[{id:"f",label:"Frequency (×10¹⁴ Hz)",min:3,max:15,step:0.1,value:9},{id:"I",label:"Intensity",min:1,max:10,step:1,value:5},{id:"m",label:"Metal",options:[["2.3","Sodium (φ = 2.3 eV)"],["4.3","Zinc (φ = 4.3 eV)"],["5.1","Gold (φ = 5.1 eV)"]],value:"2.3"}],()=>{});const r=readout(el);let ph=[],el_=[];
o.redraw=()=>{clear(o);const ctx=o.ctx;ctx.fillStyle="#b8bec4";ctx.fillRect(o.W*0.45,40,30,o.H-80);text(ctx,"metal",o.W*0.45+15,32,C.ink,"center",SM);const hf=4.14e-15*v.f*1e14;
 const col=v.f<4.3?"#c0392b":v.f<7.5?`hsl(${270-(v.f-4.3)*80},80%,50%)`:"#7b5ea7";ph.forEach(p=>{ctx.strokeStyle=col;ctx.lineWidth=2;ctx.beginPath();for(let k=0;k<12;k++)ctx.lineTo(p.x-k*3,p.y+4*Math.sin((p.x-k*3)*v.f/12));ctx.stroke();});el_.forEach(e=>dot(ctx,e.x,e.y,C.blue,4));
 const KE=hf-(+v.m);r.innerText=`Photon energy hf = ${hf.toFixed(2)} eV. Work function φ = ${v.m} eV.\n${KE>0?`Electrons emitted with KEmax = hf − φ = ${KE.toFixed(2)} eV. More intensity → more electrons per second, same KEmax.`:"Below threshold frequency: no electrons, however bright the light. This is evidence that light comes in photons."}`;};
loop(o,dt=>{if(Math.random()<dt*v.I*3)ph.push({x:20,y:rnd(60,o.H-60)});const hf=4.14e-15*v.f*1e14,KE=hf-(+v.m);ph.forEach(p=>{p.x+=300*dt;if(p.x>=o.W*0.45&&!p.d){p.d=true;if(KE>0)el_.push({x:o.W*0.45+30,y:p.y,v:80+KE*80});}});ph=ph.filter(p=>!p.d);el_.forEach(e=>e.x+=e.v*dt);el_=el_.filter(e=>e.x<o.W);o.redraw();});}};

/* Two-source interference */
A.interference={title:"Interference & Young's double slit",help:"Waves from two slits overlap. Where they arrive in phase (path difference nλ) you get bright fringes; out of phase gives dark fringes. Fringe spacing w = λD/s.",
init(el){const o=canvas(el,300);const v=controls(el,[{id:"l",label:"Wavelength λ (nm)",min:400,max:700,step:10,value:600},{id:"s",label:"Slit separation s (mm)",min:0.1,max:1,step:0.05,value:0.3},{id:"D",label:"Screen distance D (m)",min:0.5,max:3,step:0.1,value:1.5}],()=>{});const r=readout(el);let t=0;
o.redraw=()=>{clear(o);const ctx=o.ctx;const W=o.W*0.65,H=o.H;const s1=[30,H/2-v.s*60],s2=[30,H/2+v.s*60];const k=2*Math.PI/(v.l/25);const img=ctx.createImageData(Math.floor(W/3),Math.floor(H/3));
 for(let y=0;y<img.height;y++)for(let x=0;x<img.width;x++){const px=x*3,py=y*3;const d1=Math.hypot(px-s1[0],py-s1[1]),d2=Math.hypot(px-s2[0],py-s2[1]);const a=Math.sin(k*d1-t*6)+Math.sin(k*d2-t*6);const c=128+a*60;const i=(y*img.width+x)*4;img.data[i]=c*0.7;img.data[i+1]=c*0.85;img.data[i+2]=c;img.data[i+3]=255;}
 const tmp=document.createElement("canvas");tmp.width=img.width;tmp.height=img.height;tmp.getContext("2d").putImageData(img,0,0);ctx.imageSmoothingEnabled=true;ctx.drawImage(tmp,0,0,W,H);
 const w=v.l*1e-9*v.D/(v.s*1e-3);const sx=W+20;for(let y=0;y<H;y++){const ang=(y-H/2)/H*0.012;const I=Math.cos(Math.PI*v.s*1e-3*ang/(v.l*1e-9))**2;const hue=v.l<450?270:v.l<500?220:v.l<570?120:v.l<600?55:v.l<630?30:0;ctx.fillStyle=`hsla(${hue},90%,55%,${I})`;ctx.fillRect(sx,y,o.W-sx-10,1);}
 r.innerText=`Fringe spacing w = λD/s = ${v.l}×10⁻⁹ × ${v.D} ÷ ${v.s}×10⁻³ = ${(w*1000).toFixed(2)} mm\nBright fringe: path difference = nλ. Dark fringe: (n + ½)λ. Needs coherent sources (same frequency, constant phase difference).`;};
loop(o,dt=>{t+=dt;o.redraw();});}};

/* Stationary waves */
A.standing={title:"Stationary waves on a string",help:"Two waves travelling in opposite directions superpose. Nodes never move; antinodes oscillate most. Harmonic n has n loops: f = n × (1/2L)√(T/μ).",
init(el){const o=canvas(el,250);const v=controls(el,[{id:"n",label:"Harmonic n",min:1,max:6,step:1,value:3},{id:"show",label:"Show travelling waves",options:[["0","No"],["1","Yes"]],value:"0"}],()=>{});const r=readout(el);let t=0;
o.redraw=()=>{clear(o);const ctx=o.ctx;const L=o.W-80,x0=40,cy=o.H/2,A=50,k=v.n*Math.PI/L,w=3;
 if(v.show==="1"){[[1,"rgba(47,111,214,.5)"],[-1,"rgba(229,72,77,.5)"]].forEach(([d,c])=>{ctx.strokeStyle=c;ctx.lineWidth=1.5;ctx.beginPath();for(let x=0;x<=L;x+=3)ctx.lineTo(x0+x,cy-A/2*Math.sin(k*x-d*w*t));ctx.stroke();});}
 ctx.strokeStyle=C.coral;ctx.lineWidth=3;ctx.beginPath();for(let x=0;x<=L;x+=3)ctx.lineTo(x0+x,cy-A*Math.sin(k*x)*Math.cos(w*t));ctx.stroke();for(let i=0;i<=v.n;i++)dot(ctx,x0+i*L/v.n,cy,C.g,5);text(ctx,"N = node",x0,cy+70,C.g,"left",SM);
 line(ctx,x0,cy-70,x0,cy+60,C.ink,4);line(ctx,x0+L,cy-70,x0+L,cy+60,C.ink,4);
 r.innerText=`Harmonic ${v.n}: ${v.n} loop${v.n>1?"s":""}, wavelength λ = 2L/${v.n}, ${v.n+1} nodes.\nUnlike progressive waves, stationary waves store energy; points between adjacent nodes oscillate in phase.`;};
loop(o,dt=>{t+=dt;o.redraw();});}};

/* Capacitor charge/discharge */
A.capacitor={title:"Capacitors: charging & discharging",help:"Through a resistor, a capacitor charges and discharges exponentially. The time constant τ = RC is the time to fall to 37% (or charge to 63%).",
init(el){const o=canvas(el,290);const v=controls(el,[{id:"R",label:"R (kΩ)",min:1,max:100,step:1,value:20},{id:"C",label:"C (µF)",min:10,max:1000,step:10,value:200},{id:"m",label:"Mode",options:[["d","Discharging"],["c","Charging"]],value:"d"}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const tau=v.R*1e3*v.C*1e-6;const T=Math.max(5*tau,1);const P=plot(o,0,T,0,1.05,44);P.axes("time / s","V / V₀",[KIT.nice(T),0.2]);const f=v.m==="d"?t=>Math.exp(-t/tau):t=>1-Math.exp(-t/tau);P.fn(f,C.coral,3,0,T);
 const ctx=o.ctx;line(ctx,P.X(tau),P.Y(0),P.X(tau),P.Y(f(tau)),C.purple,1.5,[4,4]);line(ctx,P.X(0),P.Y(f(tau)),P.X(tau),P.Y(f(tau)),C.purple,1.5,[4,4]);text(ctx,"τ",P.X(tau)+4,P.Y(0)-6,C.purple,"left",B);
 r.innerText=`τ = RC = ${v.R} kΩ × ${v.C} µF = ${tau.toFixed(2)} s. After one τ: ${v.m==="d"?"37% left":"63% charged"}; after 5τ it is essentially complete.\n${v.m==="d"?"V = V₀e^(−t/RC); same shape for Q and I.":"V = V₀(1 − e^(−t/RC))."} Energy stored E = ½CV².`;};o.redraw();}};

/* Binding energy curve */
const BE=[[1,0],[2,1.1],[4,7.07],[6,5.3],[12,7.68],[16,7.98],[20,8.03],[40,8.55],[56,8.79],[60,8.78],[90,8.71],[120,8.5],[160,8.25],[200,7.92],[235,7.59],[238,7.57]];
A.binding={title:"Binding energy per nucleon",help:"Iron-56 is at the peak: the most stable nucleus. Light nuclei release energy by fusing (moving up the curve from the left); heavy nuclei release energy by splitting (fission, from the right).",
init(el){const o=canvas(el,290);const r=readout(el);let sel=56;
o.c.addEventListener("pointermove",e=>{const b=o.c.getBoundingClientRect();const x=e.clientX-b.left;sel=Math.max(1,Math.min(240,Math.round((x-44)/(o.W-56)*240)));o.redraw();});
const be=A_=>{for(let i=1;i<BE.length;i++)if(BE[i][0]>=A_){const [a0,b0]=BE[i-1],[a1,b1]=BE[i];return b0+(b1-b0)*(A_-a0)/(a1-a0);}return 7.57;};
o.redraw=()=>{clear(o);const P=plot(o,0,240,0,9.5,44);P.axes("nucleon number A","BE per nucleon / MeV",[20,1]);P.fn(be,C.coral,3,1,240);P.dot(56,be(56),C.g,6,"Fe-56");P.dot(4,be(4),C.blue,5,"He-4");P.dot(235,be(235),C.purple,5,"U-235");P.dot(sel,be(sel),C.ink,5);
 const ctx=o.ctx;arrow(ctx,P.X(5),P.Y(3),P.X(40),P.Y(7.5),C.blue);text(ctx,"fusion",P.X(15),P.Y(3),C.blue,"left",B);arrow(ctx,P.X(230),P.Y(6.6),P.X(130),P.Y(7.9),C.purple);text(ctx,"fission",P.X(180),P.Y(6.3),C.purple,"center",B);
 r.innerText=`A = ${sel}: about ${be(sel).toFixed(2)} MeV per nucleon. Total binding energy ≈ ${(be(sel)*sel).toFixed(0)} MeV.\nBinding energy = mass defect × c² (ΔE = Δmc²). Moving towards Fe-56 increases BE per nucleon, releasing energy.`;};o.redraw();}};

/* Black body / Wien */
A.blackbody={title:"Black-body radiation: stars' colour & temperature",help:"Hotter stars peak at shorter wavelengths (Wien: λmax T = 2.9 × 10⁻³ m K) and emit much more power (Stefan: P = σAT⁴).",
init(el){const o=canvas(el,290);const v=controls(el,[{id:"T",label:"Surface temperature (K)",min:3000,max:12000,step:100,value:5800}],()=>o.redraw());const r=readout(el);
const pl=(l,T)=>{const x=l*1e-9;return 1/(Math.pow(x,5)*(Math.exp(1.4388e-2/(x*T))-1));};
o.redraw=()=>{clear(o);const ctx=o.ctx;const m=pl(2.9e-3/12000*1e9,12000);const P=plot(o,100,2000,0,1.05,44);for(let l=400;l<700;l+=4){const hue=270-(l-400)/300*270;ctx.fillStyle=`hsla(${hue},90%,60%,.18)`;ctx.fillRect(P.X(l),P.Y(1.05),P.X(l+4)-P.X(l),P.Y(0)-P.Y(1.05));}
 P.axes("wavelength / nm","intensity (relative)",[200,0.2]);[4000,6000,9000].forEach(T=>P.fn(l=>pl(l,T)/m,C.g3,1,100,2000));P.fn(l=>pl(l,v.T)/m,C.coral,3,100,2000);const lm=2.9e-3/v.T*1e9;P.dot(lm,pl(lm,v.T)/m,C.g,5,`λmax ${lm.toFixed(0)} nm`);
 const col=v.T<4000?"#ff8a4c":v.T<5200?"#ffc07a":v.T<6500?"#fff4d6":v.T<8500?"#e6eeff":"#aac4ff";dot(ctx,o.W-60,60,col,30);ctx.strokeStyle=C.grid;ctx.stroke();
 r.innerText=`λmax = 2.9 × 10⁻³ / ${v.T} = ${lm.toFixed(0)} nm. The star looks ${v.T<4000?"red":v.T<5200?"orange":v.T<6500?"yellow-white":v.T<8500?"white":"blue-white"}.\nPower ∝ T⁴: this star emits ${Math.pow(v.T/5800,4).toFixed(2)}× the Sun's power per m².`;};o.redraw();}};

/* X-ray / ultrasound attenuation */
A.attenuation={title:"Medical imaging: attenuation & ultrasound",help:"X-rays are absorbed more by dense, high-Z materials like bone: I = I₀e^(−μx). Ultrasound reflects at boundaries between materials with different acoustic impedance.",
init(el){const o=canvas(el,280);const v=controls(el,[{id:"m",label:"Mode",options:[["x","X-ray attenuation"],["u","Ultrasound reflection"]],value:"x"},{id:"mu",label:"Attenuation coefficient μ (cm⁻¹)",min:0.1,max:3,step:0.1,value:0.5}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);if(v.m==="x"){const P=plot(o,0,10,0,1.05,44);P.axes("thickness x / cm","I / I₀",[1,0.2]);[["soft tissue",0.2,C.g3],["bone",0.6,C.blue],["chosen",v.mu,C.coral]].forEach(([l,mu,c])=>P.fn(x=>Math.exp(-mu*x),c,l==="chosen"?3:1.5,0,10));
  r.innerText=`I = I₀e^(−μx). With μ = ${v.mu} cm⁻¹, half-value thickness = ln2/μ = ${(Math.LN2/v.mu).toFixed(2)} cm.\nBone absorbs more than soft tissue, so it shows up white. Contrast media (barium, iodine) have high μ.`;}
 else{const ctx=o.ctx;const Z=[["gel",1.5],["skin/fat",1.38],["muscle",1.7],["bone",7.8],["muscle",1.7]];const w=(o.W-60)/Z.length;Z.forEach(([n,z],i)=>{ctx.fillStyle=["#dfeefa","#ffe3d6","#f4b4a8","#efe9da","#f4b4a8"][i];ctx.fillRect(30+i*w,40,w,o.H-100);text(ctx,n,30+i*w+w/2,o.H-44,C.ink,"center",SM);if(i>0){const z1=Z[i-1][1],z2=z;const R=((z2-z1)/(z2+z1))**2;text(ctx,`${(R*100).toFixed(1)}% reflected`,30+i*w,30,C.coralD,"center",SM);line(ctx,30+i*w,40,30+i*w,o.H-60,C.coralD,1+R*20);}});
  r.innerText="Fraction reflected = ((Z₂ − Z₁)/(Z₂ + Z₁))² where Z = ρc. Big impedance mismatches (tissue–bone, air–skin) reflect strongly. Gel removes the air gap so ultrasound can get in.";}};o.redraw();}};

/* Rotational dynamics */
A.rotation={title:"Rotational dynamics: torque & moment of inertia",help:"Torque = Iα, just like F = ma. Mass further from the axis gives a bigger moment of inertia, so the same torque produces less angular acceleration.",
init(el){const o=canvas(el,260);const v=controls(el,[{id:"tq",label:"Torque (N m)",min:0,max:10,step:0.5,value:4},{id:"r",label:"Mass distance from axis (m)",min:0.1,max:1,step:0.05,value:0.5},{id:"m",label:"Mass (kg)",min:0.5,max:5,step:0.5,value:2}],()=>{w=0;th=0;});const r=readout(el);let w=0,th=0;
o.redraw=()=>{clear(o);const ctx=o.ctx;const I=2*v.m*v.r*v.r+0.05;const cx=o.W/2,cy=o.H/2,R=v.r*100;line(ctx,cx-R*Math.cos(th),cy-R*Math.sin(th),cx+R*Math.cos(th),cy+R*Math.sin(th),C.g,5);dot(ctx,cx,cy,C.ink,6);[1,-1].forEach(s=>dot(ctx,cx+s*R*Math.cos(th),cy+s*R*Math.sin(th),C.coral,6+v.m*2));
 r.innerText=`I = Σmr² = 2 × ${v.m} × ${v.r}² = ${I.toFixed(2)} kg m². α = τ/I = ${(v.tq/I).toFixed(2)} rad/s². ω now ${w.toFixed(1)} rad/s\nRotational KE = ½Iω² = ${(0.5*I*w*w).toFixed(1)} J. Angular momentum L = Iω is conserved without external torque.`;};
loop(o,dt=>{const I=2*v.m*v.r*v.r+0.05;w=Math.min(40,w+v.tq/I*dt);th+=w*dt;o.redraw();});}};

/* Logic gates */
const GATES={AND:(a,b)=>a&&b,OR:(a,b)=>a||b,NOT:a=>!a,NAND:(a,b)=>!(a&&b),NOR:(a,b)=>!(a||b),XOR:(a,b)=>a!==b};
A.logicgates={title:"Logic gates & truth tables",help:"Click the inputs to switch them on and off. The truth table shows every combination.",
init(el){const o=canvas(el,240);const v=controls(el,[{id:"g",label:"Gate",options:Object.keys(GATES).map(k=>[k,k]),value:"AND"}],()=>o.redraw());const r=readout(el);let a=1,b=0;
o.c.addEventListener("click",e=>{const bb=o.c.getBoundingClientRect();const y=e.clientY-bb.top,x=e.clientX-bb.left;if(x<120){if(y<o.H/2)a=1-a;else b=1-b;o.redraw();}});
o.redraw=()=>{clear(o);const ctx=o.ctx;const g=v.g,one=g==="NOT";const out=+GATES[g](!!a,!!b);[[a,o.H/2-40,"A"],[b,o.H/2+40,"B"]].slice(0,one?1:2).forEach(([s,y,l])=>{dot(ctx,60,one?o.H/2:y,s?C.ok:"#c9ced3",18);text(ctx,l,60,(one?o.H/2:y)+5,"#fff","center",BIG);line(ctx,78,one?o.H/2:y,170,one?o.H/2:y,s?C.ok:C.grid,3);});
 ctx.fillStyle="#fff";ctx.fillRect(170,o.H/2-50,110,100);ctx.strokeStyle=C.g;ctx.lineWidth=2;ctx.strokeRect(170,o.H/2-50,110,100);text(ctx,g,225,o.H/2+6,C.g,"center",BIG);line(ctx,280,o.H/2,360,o.H/2,out?C.ok:C.grid,3);dot(ctx,380,o.H/2,out?"#f6c445":"#c9ced3",18);
 const rows=one?[[0],[1]]:[[0,0],[0,1],[1,0],[1,1]];const tx=o.W-200;text(ctx,one?"A | Q":"A B | Q",tx,40,C.ink,"left","700 14px 'JetBrains Mono'");rows.forEach((rw,i)=>{const q=+GATES[g](...rw.map(Boolean));const cur=one?rw[0]===a:rw[0]===a&&rw[1]===b;text(ctx,`${rw.join(" ")} | ${q}`,tx,64+i*22,cur?C.coralD:C.ink,"left",cur?"700 14px 'JetBrains Mono'":"14px 'JetBrains Mono'");});
 r.innerText=`Output Q = ${out}. Click the input circles to toggle them.`;};o.redraw();}};
})();
