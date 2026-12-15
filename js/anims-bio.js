/* Biology animations (GCSE + A-level) */
(function(){
const {C,canvas,controls,readout,buttons,loop,plot,clear,r2,r3,text,arrow,drag,poly,line,dot,arc}=KIT;
const A=window.ANIMS;const B="600 14px Inter, sans-serif",BIG="700 18px Inter, sans-serif",SM="12px Inter, sans-serif";
const rnd=(a,b)=>a+Math.random()*(b-a);

/* Cells */
const ORG={animal:["nucleus","cytoplasm","cell membrane","mitochondria","ribosomes"],plant:["nucleus","cytoplasm","cell membrane","mitochondria","ribosomes","cell wall","chloroplasts","vacuole"],bacteria:["cytoplasm","cell membrane","ribosomes","cell wall","DNA loop","plasmids","flagellum"]};
const FUN={nucleus:"contains DNA; controls the cell",cytoplasm:"where most reactions happen",["cell membrane"]:"controls what enters and leaves",mitochondria:"aerobic respiration releases energy",ribosomes:"protein synthesis",["cell wall"]:"strengthens the cell (cellulose in plants)",chloroplasts:"photosynthesis (contain chlorophyll)",vacuole:"cell sap; keeps the cell firm",["DNA loop"]:"bacterial chromosome, free in cytoplasm",plasmids:"small rings of extra DNA",flagellum:"tail for movement"};
A.cellbuild={title:"Animal, plant and bacterial cells",help:"Pick a cell type, then click a structure in the list (or on the drawing) to see what it does.",
init(el){const o=canvas(el,300);const v=controls(el,[{id:"t",label:"Cell",options:[["animal","Animal cell"],["plant","Plant cell"],["bacteria","Bacterial cell"]],value:"plant"},{id:"o",label:"Highlight",options:Object.keys(FUN).map(k=>[k,k]),value:"chloroplasts"}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const ctx=o.ctx;const t=v.t,h=v.o,cx=o.W/2,cy=o.H/2;const on=k=>h===k?C.coralD:null;const has=k=>ORG[t].includes(k);
 if(t==="plant"){ctx.fillStyle=on("cell wall")?"#ffcdbf":"#cfe8c4";ctx.fillRect(cx-170,cy-110,340,220);ctx.fillStyle="#f3fbef";ctx.fillRect(cx-160,cy-100,320,200);ctx.strokeStyle=on("cell membrane")||C.g;ctx.lineWidth=on("cell membrane")?4:2;ctx.strokeRect(cx-160,cy-100,320,200);
  ctx.fillStyle=on("vacuole")?"#ffcdbf":"#d9ecfa";ctx.fillRect(cx-60,cy-60,150,120);text(ctx,"vacuole",cx+15,cy+4,C.muted,"center",SM);
  for(let i=0;i<7;i++){ctx.fillStyle=on("chloroplasts")||"#3f9f3a";ctx.beginPath();ctx.ellipse(cx-140+i*45,i%2?cy-82:cy+82,14,7,0,0,7);ctx.fill();}
  ctx.fillStyle=on("nucleus")||"#7b5ea7";ctx.beginPath();ctx.arc(cx-110,cy,26,0,7);ctx.fill();}
 else if(t==="animal"){ctx.fillStyle="#fff3ee";ctx.beginPath();ctx.ellipse(cx,cy,180,115,0,0,7);ctx.fill();ctx.strokeStyle=on("cell membrane")||C.g;ctx.lineWidth=on("cell membrane")?4:2;ctx.stroke();ctx.fillStyle=on("nucleus")||"#7b5ea7";ctx.beginPath();ctx.arc(cx,cy,32,0,7);ctx.fill();}
 else{ctx.fillStyle=on("cell wall")?"#ffcdbf":"#e9e2f5";ctx.beginPath();ctx.ellipse(cx,cy,190,85,0,0,7);ctx.fill();ctx.fillStyle="#f8f5fc";ctx.beginPath();ctx.ellipse(cx,cy,180,75,0,0,7);ctx.fill();ctx.strokeStyle=on("cell membrane")||C.g;ctx.lineWidth=on("cell membrane")?4:2;ctx.stroke();
  ctx.strokeStyle=on("DNA loop")||"#7b5ea7";ctx.lineWidth=3;ctx.beginPath();for(let a=0;a<7;a+=0.1){const rr=40+8*Math.sin(a*5);ctx.lineTo(cx-20+rr*Math.cos(a),cy+rr*0.6*Math.sin(a));}ctx.stroke();[[cx+90,cy-30],[cx+110,cy+25]].forEach(([x,y])=>{ctx.strokeStyle=on("plasmids")||"#b07bd8";ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(x,y,10,0,7);ctx.stroke();});
  ctx.strokeStyle=on("flagellum")||C.g;ctx.lineWidth=2.5;ctx.beginPath();for(let x=0;x<70;x+=2)ctx.lineTo(cx+190+x,cy+10*Math.sin(x/6));ctx.stroke();}
 if(has("mitochondria"))for(let i=0;i<3;i++){ctx.fillStyle=on("mitochondria")||"#e07b39";ctx.beginPath();ctx.ellipse(cx+(t==="plant"?120:90)+(i%2)*10,cy-50+i*45,16,8,0.4,0,7);ctx.fill();}
 for(let i=0;i<24;i++)dot(ctx,cx-140+(i*53)%280,cy-70+(i*37)%140,on("ribosomes")||"#555",on("ribosomes")?3:1.8);
 r.innerText=has(h)?`${h}: ${FUN[h]}.`:`A ${t} cell has no ${h}.${t==="bacteria"&&h==="nucleus"?" Bacteria are prokaryotes: their DNA is free in the cytoplasm.":""}\nStructures in a ${t} cell: ${ORG[t].join(", ")}.`;};o.redraw();}};

/* Magnification */
A.magnify={title:"Magnification & scale",help:"magnification = image size ÷ actual size. Zoom in on a cell and keep track of the units: 1 mm = 1000 µm.",
init(el){const o=canvas(el,260);const v=controls(el,[{id:"m",label:"Magnification",min:40,max:2000,step:20,value:400},{id:"a",label:"Actual size (µm)",min:5,max:100,step:1,value:20}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const ctx=o.ctx;const img=v.a*v.m/1000;const px=Math.min(o.W*0.8,img*8);ctx.fillStyle="#fff3ee";ctx.beginPath();ctx.ellipse(o.W/2,o.H/2,px/2,Math.min(px/3,o.H/2-20),0,0,7);ctx.fill();ctx.strokeStyle=C.g;ctx.lineWidth=2;ctx.stroke();dot(ctx,o.W/2,o.H/2,"#7b5ea7",Math.max(3,px/12));
 arrow(ctx,o.W/2-px/2,o.H-20,o.W/2+px/2,o.H-20,C.coralD);text(ctx,`image ${r3(img)} mm`,o.W/2,o.H-28,C.coralD,"center",B);
 r.innerText=`Image size = magnification × actual size = ${v.m} × ${v.a} µm = ${v.m*v.a} µm = ${r3(img)} mm\nRearrange: actual = image ÷ magnification. Electron microscopes reach far higher magnification and resolution.`;};o.redraw();}};

/* Mitosis & meiosis */
const MIT=["Interphase: DNA replicates; organelles copied","Prophase: chromosomes condense; nuclear membrane breaks down","Metaphase: chromosomes line up across the middle","Anaphase: chromatids pulled to opposite poles","Telophase & cytokinesis: two identical nuclei, cell divides"];
const MEI=["Interphase: DNA replicates","Meiosis I: homologous pairs line up; crossing over swaps sections","Meiosis I: pairs separate (independent assortment)","Meiosis II: chromatids separate","Result: 4 haploid cells, all genetically different"];
A.mitosis={title:"Cell division: mitosis & meiosis",help:"Step through the stages. Mitosis makes 2 identical diploid cells (growth, repair). Meiosis makes 4 different haploid gametes.",
init(el){const o=canvas(el,280);const v=controls(el,[{id:"t",label:"Type",options:[["mit","Mitosis"],["mei","Meiosis"]],value:"mit"}],()=>{k=0;o.redraw();});const r=readout(el);let k=0;
buttons(el,[["Next stage ▶",()=>{k=Math.min(k+1,4);o.redraw();},"coral"],["↺ Restart",()=>{k=0;o.redraw();}]]);
const chrom=(ctx,x,y,col,dbl,ang=0)=>{ctx.save();ctx.translate(x,y);ctx.rotate(ang);ctx.strokeStyle=col;ctx.lineWidth=6;ctx.lineCap="round";if(dbl){ctx.beginPath();ctx.moveTo(-4,-14);ctx.lineTo(-4,14);ctx.moveTo(4,-14);ctx.lineTo(4,14);ctx.stroke();dot(ctx,0,0,"#333",3);}else{ctx.beginPath();ctx.moveTo(0,-14);ctx.lineTo(0,14);ctx.stroke();}ctx.restore();};
o.redraw=()=>{clear(o);const ctx=o.ctx;const mei=v.t==="mei";const cy=o.H/2;const cols=[C.coral,"#f5b0a3",C.blue,"#9cbcf0"];
 const cell=(x,y,w,h)=>{ctx.fillStyle="#fff7f3";ctx.beginPath();ctx.ellipse(x,y,w,h,0,0,7);ctx.fill();ctx.strokeStyle=C.g;ctx.lineWidth=2;ctx.stroke();};
 if(k<=1){cell(o.W/2,cy,150,100);if(k===0){ctx.strokeStyle=C.muted;ctx.setLineDash([4,4]);ctx.beginPath();ctx.arc(o.W/2,cy,55,0,7);ctx.stroke();ctx.setLineDash([]);}cols.forEach((c,i)=>chrom(ctx,o.W/2-45+i*30,cy+(i%2)*14,c,true,0.3*(i-1.5)));if(mei&&k===1){text(ctx,"crossing over",o.W/2,cy+80,C.coralD,"center",B);}}
 else if(k===2){cell(o.W/2,cy,150,100);line(ctx,o.W/2-130,cy,o.W/2+130,cy,C.muted,1,[4,4]);if(mei){[[C.coral,C.blue],["#f5b0a3","#9cbcf0"]].forEach((pr,i)=>{chrom(ctx,o.W/2-40+i*80,cy-16,pr[0],true,Math.PI/2);chrom(ctx,o.W/2-40+i*80,cy+16,pr[1],true,Math.PI/2);});}else cols.forEach((c,i)=>chrom(ctx,o.W/2-60+i*40,cy,c,true));}
 else if(k===3){cell(o.W/2,cy,190,100);if(mei){[C.coral,"#f5b0a3"].forEach((c,i)=>chrom(ctx,o.W/2-130+i*30,cy,c,true));[C.blue,"#9cbcf0"].forEach((c,i)=>chrom(ctx,o.W/2+100+i*30,cy,c,true));}else cols.forEach((c,i)=>{chrom(ctx,o.W/2-140+i*14,cy-20+i*12,c,false);chrom(ctx,o.W/2+100+i*14,cy-20+i*12,c,false);});}
 else{if(mei){[0,1,2,3].forEach(i=>{const x=o.W/2-180+i*120;cell(x,cy,52,45);chrom(ctx,x-10,cy,[C.coral,"#f5b0a3",C.blue,"#9cbcf0"][i],false);chrom(ctx,x+10,cy,[C.blue,"#9cbcf0",C.coral,"#f5b0a3"][(i+1)%4],false);});}else{[-1,1].forEach(s=>{const x=o.W/2+s*120;cell(x,cy,100,80);cols.forEach((c,i)=>chrom(ctx,x-45+i*30,cy,c,false));});}}
 const S=mei?MEI:MIT;r.innerText=`${k+1}/5 · ${S[k]}\n${mei?"Meiosis: 46 → 23 chromosomes in humans; variation from crossing over and independent assortment.":"Mitosis: 46 → 46; daughter cells identical to the parent."}`;};o.redraw();}};

/* Surface area to volume */
A.surfacearea={title:"Surface area to volume ratio",help:"As a cube gets bigger, its volume grows faster than its surface area, so the SA:V ratio falls. That's why large organisms need exchange surfaces and transport systems.",
init(el){const o=canvas(el,260);const v=controls(el,[{id:"s",label:"Side length (cm)",min:1,max:6,step:1,value:2}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const ctx=o.ctx;const s=v.s,u=Math.min(26,150/s);const x=80,y=o.H-40;
 for(let i=0;i<s;i++)for(let j=0;j<s;j++){const px=x+i*u,py=y-j*u;poly(ctx,[[px,py],[px+u,py],[px+u,py-u],[px,py-u]],"#ffb7a8",C.g,1);}
 const dx=s*u*0.45,dy=-s*u*0.3;poly(ctx,[[x,y-s*u],[x+s*u,y-s*u],[x+s*u+dx,y-s*u+dy],[x+dx,y-s*u+dy]],"#ffd5cb",C.g,1.5);poly(ctx,[[x+s*u,y],[x+s*u+dx,y+dy],[x+s*u+dx,y-s*u+dy],[x+s*u,y-s*u]],"#e9917e",C.g,1.5);
 const SA=6*s*s,V=s**3;const sub={ctx,W:o.W,H:o.H};ctx.save();ctx.translate(o.W*0.5,0);sub.W=o.W*0.5;const P=plot(sub,0,6.5,0,6.5,40);P.axes("side","SA : V",[1,1]);P.fn(t=>6/t,C.coral,2.5,0.9,6.5);P.dot(s,6/s,C.g,6);ctx.restore();
 r.innerText=`Surface area = 6 × ${s}² = ${SA} cm², volume = ${s}³ = ${V} cm³, SA:V = ${r3(SA/V)} : 1\nExchange surfaces fix this with folds, villi, alveoli and gills (bigger area, thin, good blood supply).`;};o.redraw();}};

/* Countercurrent */
A.countercurrent={title:"Gills: countercurrent vs parallel flow",help:"In countercurrent flow, water and blood move in opposite directions, so blood always meets water with more oxygen and diffusion continues along the whole gill.",
init(el){const o=canvas(el,250);const v=controls(el,[{id:"m",label:"Flow",options:[["cc","Countercurrent (fish)"],["par","Parallel"]],value:"cc"}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const ctx=o.ctx;const n=8,L=60,R=o.W-60;const w=(R-L)/n;let bloodEnd;
 for(let i=0;i<n;i++){const f=i/(n-1);const cc=v.m==="cc";const wv=cc?100-70*f:100-45*f;const blood=cc?wv-10:10+40*(1-Math.exp(-3*f));
  ctx.fillStyle=`rgba(47,111,214,${wv/110})`;ctx.fillRect(L+i*w,60,w-2,50);ctx.fillStyle=`rgba(229,72,77,${blood/110})`;ctx.fillRect(L+i*w,130,w-2,50);text(ctx,`${wv.toFixed(0)}%`,L+i*w+w/2,92,"#fff","center","700 11px Inter");text(ctx,`${blood.toFixed(0)}%`,L+i*w+w/2,160,"#fff","center","700 11px Inter");}
 arrow(ctx,L,45,R,45,C.blue);text(ctx,"water",L,38,C.blue,"left",B);if(v.m==="cc"){arrow(ctx,R,200,L,200,C.coralD);}else arrow(ctx,L,200,R,200,C.coralD);text(ctx,"blood",v.m==="cc"?R:L,220,C.coralD,v.m==="cc"?"right":"left",B);
 r.innerText=v.m==="cc"?"Countercurrent: blood always meets water with a higher O₂ concentration, so a gradient is kept along the whole length: blood leaves ~80–90% saturated.":"Parallel flow: the gradient disappears halfway; blood can't get above ~50% saturated.";};o.redraw();}};

/* Heart & cardiac cycle */
A.heart={title:"The heart & cardiac cycle",help:"Watch one heartbeat. Atria contract first, then ventricles. Valves stop blood flowing backwards. Blue = deoxygenated, red = oxygenated.",
init(el){const o=canvas(el,320);const v=controls(el,[{id:"hr",label:"Heart rate (bpm)",min:40,max:180,step:5,value:70}],()=>{});const r=readout(el);let t=0;
o.redraw=()=>{clear(o);const ctx=o.ctx;const ph=(t*v.hr/60)%1;const at=ph<0.15,vc=ph>=0.15&&ph<0.5;const cx=o.W/2,cy=o.H/2+10;const sq=k=>k?0.85:1;
 const ch=(x,y,w,h,col,lab,c)=>{ctx.fillStyle=col;ctx.beginPath();ctx.ellipse(x,y,w*sq(c),h*sq(c),0,0,7);ctx.fill();ctx.strokeStyle=C.g;ctx.lineWidth=2;ctx.stroke();text(ctx,lab,x,y+4,"#fff","center","700 11px Inter");};
 ch(cx-60,cy-70,48,32,"#5d7fd6","RA",at);ch(cx+60,cy-70,48,32,"#e5484d","LA",at);ch(cx-60,cy+30,52,62,"#5d7fd6","RV",vc);ch(cx+60,cy+30,60,66,"#e5484d","LV (thick)",vc);
 [[cx-60,cy-38],[cx+60,cy-38]].forEach(([x,y])=>{line(ctx,x-18,y,x+18,y,at?"#fff":C.ink,3);});
 text(ctx,"vena cava",cx-150,cy-90,"#5d7fd6","left",SM);text(ctx,"pulmonary artery → lungs",cx-200,cy-130,"#5d7fd6","left",SM);text(ctx,"pulmonary vein",cx+120,cy-90,"#e5484d","left",SM);text(ctx,"aorta → body",cx+110,cy-130,"#e5484d","left",SM);
 if(vc){arrow(ctx,cx-60,cy-10,cx-110,cy-125,"#5d7fd6");arrow(ctx,cx+60,cy-10,cx+105,cy-125,"#e5484d");}if(at){arrow(ctx,cx-60,cy-60,cx-60,cy+5,"#5d7fd6");arrow(ctx,cx+60,cy-60,cx+60,cy+5,"#e5484d");}
 const stage=at?"Atrial systole: atria contract, AV valves open, blood into ventricles":vc?"Ventricular systole: ventricles contract, AV valves shut ('lub'), blood out through arteries":"Diastole: heart relaxes and refills; semilunar valves shut ('dub')";
 r.innerText=`${stage}\nOne beat lasts ${(60/v.hr).toFixed(2)} s. Cardiac output = stroke volume × heart rate ≈ 70 ml × ${v.hr} = ${(0.07*v.hr).toFixed(1)} L/min.`;};
loop(o,dt=>{t+=dt;o.redraw();});}};

/* Transpiration */
A.transpiration={title:"Transpiration & the potometer",help:"Water evaporates from leaves and pulls a water column up the xylem. In a potometer, the air bubble moves faster when transpiration is faster.",
init(el){const o=canvas(el,260);const v=controls(el,[{id:"T",label:"Temperature (°C)",min:5,max:40,step:1,value:20},{id:"h",label:"Humidity (%)",min:10,max:95,step:5,value:50},{id:"w",label:"Wind",min:0,max:10,step:1,value:3},{id:"l",label:"Light",min:0,max:10,step:1,value:6}],()=>{});const r=readout(el);let bx=0;
const rate=()=>Math.max(0.05,(0.3+v.T/20)*(1.2-v.h/100)*(1+v.w/8)*(0.3+v.l/10));
o.redraw=()=>{clear(o);const ctx=o.ctx;const R=rate();line(ctx,40,o.H-50,o.W-40,o.H-50,"#9cc9e8",8);dot(ctx,o.W-40-((bx)%(o.W-80)),o.H-50,"#fff",5);text(ctx,"capillary tube: bubble moves as the shoot takes up water",40,o.H-26,C.muted,"left",SM);
 line(ctx,90,o.H-50,90,110,"#4a8a3a",6);for(let i=0;i<4;i++){ctx.fillStyle="#5fae4b";ctx.beginPath();ctx.ellipse(90+(i%2?40:-40),60+i*14,38,14,(i%2?-1:1)*0.4,0,7);ctx.fill();}
 for(let i=0;i<Math.round(R*6);i++)text(ctx,"•",140+((bx*2+i*40)%160),60-((bx+i*20)%50),"#7fb8de","left","700 14px Inter");
 r.innerText=`Relative transpiration rate: ${R.toFixed(2)}\nFaster when warmer, drier, windier and brighter (more stomata open). Slower when humid.`;};
loop(o,dt=>{bx+=rate()*40*dt;o.redraw();});}};

/* Tumour growth */
A.tumour={title:"Controlled vs uncontrolled cell division",help:"Normal cells stop dividing when they should. A mutation can cause uncontrolled division: a tumour. Malignant tumours can spread (metastasis).",
init(el){const o=canvas(el,270);const v=controls(el,[{id:"m",label:"Cells",options:[["n","Normal tissue"],["b","Benign tumour"],["m","Malignant tumour"]],value:"m"}],()=>reset());const r=readout(el);let cells=[],t=0,spread=[];
function reset(){cells=[[o.W/2,o.H/2]];t=0;spread=[];}
o.redraw=()=>{clear(o);const ctx=o.ctx;if(v.m!=="b"){ctx.strokeStyle="#e5484d";ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(0,o.H-30);ctx.bezierCurveTo(o.W*0.3,o.H-60,o.W*0.6,o.H,o.W,o.H-40);ctx.stroke();text(ctx,"blood vessel",10,o.H-8,"#e5484d","left",SM);}
 cells.forEach(([x,y])=>dot(ctx,x,y,v.m==="n"?C.g2:"#c0392b",7));spread.forEach(s=>dot(ctx,s.x,s.y,"#c0392b",6));
 r.innerText=`${cells.length} cells. ${v.m==="n"?"Normal: division stops at the right size.":v.m==="b"?"Benign: grows but stays in one place, contained by a membrane.":"Malignant: invades tissue; cells break off into the blood and form secondary tumours."}`;};
loop(o,dt=>{t+=dt;const cap=v.m==="n"?12:260;if(cells.length<cap&&Math.random()<dt*4){const p=cells[Math.floor(Math.random()*cells.length)];const a=rnd(0,7);cells.push([p[0]+Math.cos(a)*13,p[1]+Math.sin(a)*13]);}
 if(v.m==="m"&&cells.length>60&&Math.random()<dt*1.2)spread.push({x:o.W/2,y:o.H/2,vx:rnd(-60,60),vy:rnd(20,60)});spread.forEach(s=>{s.x+=s.vx*dt;s.y+=s.vy*dt;if(s.y>o.H-40){s.vy=0;s.vx=80;}});spread=spread.filter(s=>s.x<o.W);o.redraw();});reset();}};

/* Epidemic SIR */
A.epidemic={title:"How infections spread (and how vaccines stop them)",help:"Each infected person passes it on at a rate set by contact and hygiene. Vaccinated people can't catch it. Above a threshold, herd immunity stops the outbreak.",
init(el){const o=canvas(el,300);const v=controls(el,[{id:"r0",label:"R₀ (people each case infects)",min:0.5,max:6,step:0.1,value:3},{id:"vac",label:"Vaccinated (%)",min:0,max:95,step:5,value:30}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);let S=1-v.vac/100,I=0.001,Rr=v.vac/100;const g=0.1,b=v.r0*g;const hist=[];for(let d=0;d<=200;d++){hist.push([d,S,I,Rr]);const nI=b*S*I,nR=g*I;S-=nI;I+=nI-nR;Rr+=nR;}
 const P=plot(o,0,200,0,1,40);P.axes("days","fraction",[25,0.2]);const ctx=o.ctx;[[1,C.blue,"susceptible"],[2,"#e5484d","infected"],[3,C.g2,"recovered/immune"]].forEach(([k,c,l],i)=>{ctx.strokeStyle=c;ctx.lineWidth=2.5;ctx.beginPath();hist.forEach((h,j)=>j?ctx.lineTo(P.X(h[0]),P.Y(h[k])):ctx.moveTo(P.X(h[0]),P.Y(h[k])));ctx.stroke();text(ctx,l,P.X(200)-4,40+i*16,c,"right",SM);});
 const peak=Math.max(...hist.map(h=>h[2])),thr=Math.max(0,1-1/v.r0);r.innerText=`Peak infected: ${(peak*100).toFixed(1)}% of the population.\nHerd-immunity threshold = 1 − 1/R₀ = ${(thr*100).toFixed(0)}%. ${v.vac/100>=thr?"✓ Vaccination is above the threshold, so the outbreak dies out.":"Below the threshold: an outbreak can still spread."}`;};o.redraw();}};

/* Immune response */
A.immuneresponse={title:"Primary vs secondary immune response",help:"The first infection makes antibodies slowly (you get ill). Memory cells mean a second exposure, or exposure after a vaccine, gives a faster, bigger response.",
init(el){const o=canvas(el,290);const v=controls(el,[{id:"vac",label:"Vaccinated first?",options:[["0","No: first meeting is a real infection"],["1","Yes: vaccine at day 0"]],value:"1"},{id:"d2",label:"Second exposure on day",min:20,max:60,step:1,value:35}],()=>o.redraw());const r=readout(el);
const resp=(t,start,big)=>t<start?0:big?100*(1-Math.exp(-(t-start)/2.5))*Math.exp(-Math.max(0,t-start-12)/15):25*(1-Math.exp(-(t-start-5)/4))*Math.exp(-Math.max(0,t-start-14)/10)*(t>start+5?1:0);
o.redraw=()=>{clear(o);const P=plot(o,0,80,0,110,44);P.axes("days","antibody level",[10,20]);const f=t=>Math.max(resp(t,0,false),resp(t,v.d2,true));P.fn(f,C.coral,3,0,80);line(o.ctx,P.X(0),P.Y(40),P.X(80),P.Y(40),C.muted,1,[4,4]);text(o.ctx,"level needed to stop symptoms",P.X(80)-4,P.Y(40)-6,C.muted,"right",SM);
 [[0,v.vac==="1"?"vaccine":"infection"],[v.d2,"2nd exposure"]].forEach(([d,l])=>{line(o.ctx,P.X(d),P.Y(0),P.X(d),P.Y(105),C.blue,1.5,[3,3]);text(o.ctx,l,P.X(d)+4,P.Y(100),C.blue,"left",SM);});
 r.innerText=`Primary response: slow (about a week) and small.${v.vac==="1"?" With a vaccine it happens without getting ill.":" You get ill while it builds."}\nSecondary response: memory cells → faster, larger, longer antibody production. Pathogen destroyed before symptoms.`;};o.redraw();}};

/* Photosynthesis limiting factors */
A.photosynthesis={title:"Photosynthesis: limiting factors",help:"Rate rises with light intensity until something else (CO₂ or temperature) limits it, where the graph levels off. Change the other factors and see where the plateau moves.",
init(el){const o=canvas(el,300);const v=controls(el,[{id:"co2",label:"CO₂ concentration",options:[["0.04","0.04% (air)"],["0.1","0.1%"],["0.2","0.2%"]],value:"0.04"},{id:"T",label:"Temperature (°C)",min:5,max:45,step:1,value:20},{id:"L",label:"Light intensity",min:0,max:10,step:0.1,value:4}],()=>o.redraw());const r=readout(el);
const tf=T=>T>40?Math.max(0,1-(T-40)/6):Math.exp((T-25)/14)*1.1>1.2?1.2:Math.exp((T-25)/14);const rate=(L,c,T)=>Math.min(L*1.2,{"0.04":4,"0.1":7,"0.2":9}[c])*Math.min(1.2,tf(T));
o.redraw=()=>{clear(o);const P=plot(o,0,10,0,12,44);P.axes("light intensity","rate",[1,2]);["0.04","0.1","0.2"].forEach((c,i)=>P.fn(L=>rate(L,c,v.T),[C.blue,C.g2,C.purple][i],c===v.co2?3:1.2,0,10));P.dot(v.L,rate(v.L,v.co2,v.T),C.coralD,7);
 const lim=v.L*1.2<{"0.04":4,"0.1":7,"0.2":9}[v.co2]?"light intensity":"CO₂ concentration (or temperature)";r.innerText=`Rate ≈ ${rate(v.L,v.co2,v.T).toFixed(1)} (arbitrary units). Limiting factor here: ${lim}.${v.T>40?" Too hot: enzymes denature.":""}\n6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ (light, chlorophyll). Farmers add heat, light and CO₂ in greenhouses, but only while it pays.`;};o.redraw();}};

/* Respiration & exercise */
A.respiration={title:"Respiration during exercise & oxygen debt",help:"Start exercising. Breathing and heart rate rise to deliver oxygen. If demand outstrips supply, muscles respire anaerobically, lactic acid builds up, and you need extra oxygen afterwards.",
init(el){const o=canvas(el,290);const v=controls(el,[{id:"i",label:"Exercise intensity",min:0,max:10,step:1,value:7}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const I=v.i;const supply=t=>t<5?1:t<25?Math.min(1+I*0.6,1+I*0.6*(1-Math.exp(-(t-5)/3))):1+I*0.6*Math.exp(-(t-25)/4)+(lact(t)>0?lact(t)*0.08:0);const demand=t=>t>=5&&t<25?1+I:1;
 function lact(t){if(I<5)return 0;if(t<5)return 0;if(t<25)return (I-5)*(t-5)*0.5;return (I-5)*10*Math.exp(-(t-25)/8);}
 const P=plot(o,0,50,0,14,40);P.axes("minutes","",[5,2]);P.fn(demand,C.purple,2,0,50);P.fn(supply,C.blue,2.5,0,50);P.fn(t=>lact(t)/5,C.coral,2.5,0,50);
 const ctx=o.ctx;[["energy demand",C.purple],["O₂ supply",C.blue],["lactic acid",C.coral]].forEach(([l,c],i)=>text(ctx,l,P.X(50)-4,30+i*16,c,"right",SM));text(ctx,"exercise",P.X(15),P.Y(13),C.muted,"center",SM);
 r.innerText=I<5?"Moderate exercise: oxygen supply keeps up, so respiration stays aerobic: glucose + oxygen → CO₂ + water.":`Hard exercise: demand outstrips O₂ supply → anaerobic respiration: glucose → lactic acid. After exercise you keep breathing hard to pay back the oxygen debt and break down the lactic acid.`;};o.redraw();}};

/* Reflex arc + reaction test */
A.reflex={title:"Reflex arc & reaction time",help:"Watch the impulse travel receptor → sensory neurone → relay neurone (spinal cord) → motor neurone → effector. Then test your own reaction time.",
init(el){const o=canvas(el,250);const r=readout(el);let t=0,state="idle",start=0,times=[];
buttons(el,[["⏱ Reaction test",()=>{state="wait";start=performance.now()+1000+Math.random()*2000;o.redraw();},"coral"]]);
o.c.addEventListener("pointerdown",()=>{if(state==="go"){times.push(Math.round(performance.now()-start));state="idle";}else if(state==="wait"){state="early";}});
o.redraw=()=>{clear(o);const ctx=o.ctx;if(state==="wait"||state==="go"||state==="early"){ctx.fillStyle=state==="go"?C.ok:state==="early"?"#e5484d":C.amber;ctx.fillRect(0,0,o.W,o.H);text(ctx,state==="go"?"CLICK NOW!":state==="early"?"Too early! Press the button to retry":"Wait for green…",o.W/2,o.H/2,"#fff","center","700 26px Inter");return;}
 const pts=[[50,o.H-60,"receptor (skin)"],[o.W*0.3,o.H-100,"sensory neurone"],[o.W*0.5,60,"relay neurone (spinal cord)"],[o.W*0.7,o.H-100,"motor neurone"],[o.W-60,o.H-60,"effector (muscle)"]];
 for(let i=0;i<pts.length-1;i++)line(ctx,pts[i][0],pts[i][1],pts[i+1][0],pts[i+1][1],C.g3,4);pts.forEach(p=>{dot(ctx,p[0],p[1],C.g,8);text(ctx,p[2],p[0],p[1]+(p[1]<100?-14:26),C.ink,"center",SM);});
 const s=(t%3)/3*4;const i=Math.min(3,Math.floor(s)),f=s-i;const x=pts[i][0]+(pts[i+1][0]-pts[i][0])*f,y=pts[i][1]+(pts[i+1][1]-pts[i][1])*f;dot(ctx,x,y,C.coralD,9);
 r.innerText=`Reflexes are fast and automatic: they don't go through the conscious brain. Signals cross synapses by diffusion of neurotransmitter.${times.length?`\nYour reaction times: ${times.join(", ")} ms (mean ${Math.round(times.reduce((a,b)=>a+b,0)/times.length)} ms). Voluntary reactions are slower than reflexes.`:""}`;};
loop(o,dt=>{t+=dt;if(state==="wait"&&performance.now()>=start)state="go";o.redraw();});}};

/* Blood glucose */
A.bloodglucose={title:"Blood glucose control (negative feedback)",help:"Eat a meal or exercise and watch insulin and glucagon bring blood glucose back to normal. Try type 1 diabetes (no insulin made).",
init(el){const o=canvas(el,300);const v=controls(el,[{id:"t",label:"Person",options:[["ok","Healthy"],["t1","Type 1 diabetes (no insulin)"],["t2","Type 2 (cells resist insulin)"]],value:"ok"}],()=>{g=5;hist=[];tt=0;});const r=readout(el);let g=5,hist=[],tt=0,ins=0,glu=0;
buttons(el,[["🍝 Eat a meal",()=>g+=4,"coral"],["🏃 Exercise",()=>g-=1.8],["💉 Inject insulin",()=>ins+=3]]);
o.redraw=()=>{clear(o);const P=plot(o,Math.max(0,tt-60),Math.max(60,tt),0,14,40);P.axes("time","mmol/L",[10,2]);const ctx=o.ctx;ctx.fillStyle="rgba(58,166,118,.12)";ctx.fillRect(P.X(P.xmin),P.Y(6),P.X(P.xmax)-P.X(P.xmin),P.Y(4)-P.Y(6));ctx.strokeStyle=C.coral;ctx.lineWidth=2.5;ctx.beginPath();hist.forEach((h,i)=>i?ctx.lineTo(P.X(h[0]),P.Y(h[1])):ctx.moveTo(P.X(h[0]),P.Y(h[1])));ctx.stroke();
 r.innerText=`Blood glucose: ${g.toFixed(1)} mmol/L (normal band shaded). Insulin ${ins.toFixed(1)} · Glucagon ${glu.toFixed(1)}\nHigh → pancreas releases insulin → liver/muscles take up glucose, store glycogen. Low → glucagon → glycogen broken down.`;};
loop(o,dt=>{const s=dt*3;tt+=s;const make=v.t!=="t1";if(g>5.5&&make)ins+=0.4*(g-5.5)*s;if(g<4.5)glu+=0.5*(4.5-g)*s;const eff=v.t==="t2"?0.25:1;g-=ins*0.08*eff*s;g+=glu*0.08*s;g-=0.01*s;ins*=Math.exp(-0.3*s);glu*=Math.exp(-0.3*s);g=Math.max(1.5,Math.min(14,g));
 if(!hist.length||tt-hist[hist.length-1][0]>0.25)hist.push([tt,g]);hist=hist.filter(h=>h[0]>tt-60);o.redraw();});}};

/* Homeostasis: water & temperature */
A.homeostasis={title:"Homeostasis: body temperature & water balance",help:"Change conditions and watch the body respond with negative feedback.",
init(el){const o=canvas(el,250);const v=controls(el,[{id:"m",label:"System",options:[["temp","Body temperature"],["water","Water balance (ADH)"]],value:"temp"},{id:"x",label:"Outside temperature (°C) / water drunk",min:0,max:40,step:1,value:30}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const ctx=o.ctx;const x=v.x;
 if(v.m==="temp"){const hot=x>25,cold=x<15;ctx.fillStyle="#ffe3d6";ctx.fillRect(40,40,200,o.H-80);text(ctx,"skin",140,30,C.ink,"center",B);ctx.strokeStyle="#e5484d";ctx.lineWidth=hot?10:cold?3:6;ctx.beginPath();ctx.moveTo(40,o.H/2);ctx.lineTo(240,o.H/2);ctx.stroke();
  if(hot)for(let i=0;i<6;i++)text(ctx,"💧",60+i*30,60,"#000","center","14px Inter");if(cold)text(ctx,"🥶 shiver",140,o.H-50,C.blue,"center",B);
  r.innerText=hot?`Hot (${x} °C): vasodilation (wider arterioles near the skin, more heat lost), sweating (evaporation cools).`:cold?`Cold (${x} °C): vasoconstriction, shivering (respiration releases heat), hairs raised, no sweating.`:`Comfortable (${x} °C): core stays ≈ 37 °C with little effort. The thermoregulatory centre in the brain (hypothalamus) monitors blood temperature.`;}
 else{const level=x/40;const adh=1-level;ctx.fillStyle="#f6e27a";ctx.globalAlpha=0.3+adh*0.7;ctx.fillRect(o.W/2-40,60,80,o.H-90);ctx.globalAlpha=1;ctx.strokeStyle=C.g;ctx.strokeRect(o.W/2-40,60,80,o.H-90);text(ctx,"urine",o.W/2,50,C.ink,"center",B);
  r.innerText=adh>0.5?`Dehydrated: pituitary releases more ADH → kidney collecting ducts more permeable → more water reabsorbed → small volume of concentrated urine.`:`Drank plenty: less ADH → less water reabsorbed → large volume of dilute urine.`;}};o.redraw();}};

/* Natural selection */
A.selection={title:"Natural selection: peppered moths",help:"Moths vary in colour. Birds eat the ones that stand out. Change the tree bark colour and watch the population's allele frequency shift over generations.",
init(el){const o=canvas(el,280);const v=controls(el,[{id:"bg",label:"Tree bark",options:[["light","Light (clean air)"],["dark","Dark (soot pollution)"]],value:"dark"},{id:"p",label:"Predation strength",min:0,max:1,step:0.1,value:0.5}],()=>{});const r=readout(el);let q=0.1,gen=0,hist=[[0,0.1]],acc=0;
buttons(el,[["↺ Reset",()=>{q=0.1;gen=0;hist=[[0,0.1]];},"coral"]]);
o.redraw=()=>{clear(o);const ctx=o.ctx;const dark=v.bg==="dark";ctx.fillStyle=dark?"#3c3a36":"#d9d3c4";ctx.fillRect(0,0,o.W*0.45,o.H);let seed=3;const rn=()=>{seed=(seed*9301+49297)%233280;return seed/233280;};
 for(let i=0;i<40;i++){const isD=rn()<q;const x=10+rn()*(o.W*0.45-20),y=10+rn()*(o.H-20);ctx.fillStyle=isD?"#2a2a2a":"#efeadc";ctx.beginPath();ctx.ellipse(x,y,8,5,0,0,7);ctx.fill();ctx.strokeStyle=dark===isD?"rgba(0,0,0,.08)":"rgba(0,0,0,.4)";ctx.stroke();}
 const sub={ctx,W:o.W*0.55,H:o.H};ctx.save();ctx.translate(o.W*0.45,0);const P=plot(sub,0,Math.max(30,gen),0,1,40);P.axes("generation","dark moths",[5,0.2]);ctx.strokeStyle=C.coral;ctx.lineWidth=2.5;ctx.beginPath();hist.forEach((h,i)=>i?ctx.lineTo(P.X(h[0]),P.Y(h[1])):ctx.moveTo(P.X(h[0]),P.Y(h[1])));ctx.stroke();ctx.restore();
 r.innerText=`Generation ${gen}: ${(q*100).toFixed(0)}% dark.\nVariation → those better camouflaged survive and breed → pass on alleles → allele frequency changes over generations.`;};
loop(o,dt=>{acc+=dt;if(acc>0.5){acc=0;gen++;const s=v.p*0.5;const fit=v.bg==="dark"?[1,1-s]:[1-s,1];const nd=q*fit[0],nl=(1-q)*fit[1];q=nd/(nd+nl);hist.push([gen,q]);if(gen>200){gen=0;hist=[[0,q]];}}o.redraw();});}};

/* Predator–prey */
A.predprey={title:"Predator–prey cycles",help:"More prey → predators thrive → prey numbers fall → predators starve → prey recover. The predator peak lags behind the prey peak.",
init(el){const o=canvas(el,290);const v=controls(el,[{id:"a",label:"Prey birth rate",min:0.4,max:1.5,step:0.05,value:1},{id:"c",label:"Predator death rate",min:0.3,max:1.2,step:0.05,value:0.6}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);let x=10,y=4;const H=[];const dt=0.01;for(let t=0;t<40;t+=dt){if(Math.round(t*100)%20===0)H.push([t,x,y]);const dx=v.a*x-0.15*x*y,dy=0.05*x*y-v.c*y;x+=dx*dt;y+=dy*dt;}
 const top=Math.max(...H.map(h=>Math.max(h[1],h[2])))*1.1;const P=plot(o,0,40,0,top,40);P.axes("time","population",[5,KIT.nice(top)]);const ctx=o.ctx;[[1,C.g2,"prey (rabbits)"],[2,C.coral,"predators (foxes)"]].forEach(([k,c,l],i)=>{ctx.strokeStyle=c;ctx.lineWidth=2.5;ctx.beginPath();H.forEach((h,j)=>j?ctx.lineTo(P.X(h[0]),P.Y(h[k])):ctx.moveTo(P.X(h[0]),P.Y(h[k])));ctx.stroke();text(ctx,l,P.X(40)-4,30+i*16,c,"right",SM);});
 r.innerText="Interdependence: each population depends on the other. Real data (e.g. lynx and hare) show the same lagging cycles.";};o.redraw();}};

/* Carbon cycle */
A.carboncycle={title:"The carbon cycle",help:"Carbon moves between the air, living things, the oceans and fossil fuels. Change human activity and watch the atmospheric store.",
init(el){const o=canvas(el,300);const v=controls(el,[{id:"burn",label:"Burning fossil fuels",min:0,max:10,step:1,value:6},{id:"trees",label:"Forest cover",min:0,max:10,step:1,value:5}],()=>{});const r=readout(el);let co2=280,t=0;
o.redraw=()=>{clear(o);const ctx=o.ctx;const box=(x,y,w,h,l,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h);ctx.strokeStyle=C.g;ctx.strokeRect(x,y,w,h);text(ctx,l,x+w/2,y+h/2+5,C.ink,"center",B);};
 box(o.W/2-90,20,180,46,`Atmosphere CO₂: ${co2.toFixed(0)} ppm`,"#e3eef8");box(30,140,140,46,"Plants (forest)","#d4ecc8");box(o.W/2-70,140,140,46,"Animals","#fde8d8");box(o.W-170,140,140,46,"Decomposers","#efe4d2");box(o.W/2-90,o.H-56,180,40,"Fossil fuels","#d8d2c8");
 arrow(ctx,o.W/2-80,66,110,140,C.g2);text(ctx,"photosynthesis",120,100,C.g2,"left",SM);arrow(ctx,120,140,o.W/2-50,66,C.coral);arrow(ctx,o.W/2,140,o.W/2,66,C.coral);text(ctx,"respiration",o.W/2+6,110,C.coral,"left",SM);arrow(ctx,o.W-100,140,o.W/2+60,66,C.coral);text(ctx,"decay",o.W-120,105,C.coral,"left",SM);
 arrow(ctx,o.W/2+60,o.H-56,o.W/2+80,66,"#7a5230");text(ctx,`combustion ×${v.burn}`,o.W/2+90,o.H-80,"#7a5230","left",SM);arrow(ctx,170,163,o.W/2-70,163,C.muted);text(ctx,"feeding",o.W/2-130,156,C.muted,"left",SM);
 r.innerText=`Atmospheric CO₂ ${co2.toFixed(0)} ppm and ${co2>300?"rising":"stable"}.\nCO₂ is removed by photosynthesis (more forest = more removal) and added by respiration, decay and combustion.`;};
loop(o,dt=>{t+=dt;co2+=(v.burn*0.6-v.trees*0.5)*dt;co2=Math.max(250,Math.min(900,co2));o.redraw();});}};

/* Polymers: condensation/hydrolysis */
A.polymers={title:"Condensation & hydrolysis",help:"Monomers join by condensation (a water molecule is removed for each bond). Hydrolysis uses water to break the bonds again.",
init(el){const o=canvas(el,230);const v=controls(el,[{id:"t",label:"Polymer",options:[["starch","Starch / glycogen (α-glucose, glycosidic bonds)"],["cell","Cellulose (β-glucose, alternate flipped)"],["prot","Protein (amino acids, peptide bonds)"],["tri","Triglyceride (glycerol + 3 fatty acids, ester bonds)"]],value:"starch"},{id:"n",label:"Bonds made",min:0,max:6,step:1,value:3}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const ctx=o.ctx;const n=v.n;const t=v.t;const m=t==="tri"?Math.min(n,3):n;const units=t==="tri"?4:7;const w=(o.W-80)/units;
 for(let i=0;i<units;i++){const x=40+i*w+w/2,y=o.H/2;const joined=t==="tri"?i>0&&i<=m:i<m+1&&i>0;
  if(t==="prot"){dot(ctx,x,y,"#7fb8de",18);text(ctx,"aa",x,y+4,"#fff","center","700 11px Inter");}else if(t==="tri"){if(i===0){ctx.fillStyle="#f2c94c";ctx.fillRect(x-14,y-45,28,90);text(ctx,"glycerol",x,y+60,C.ink,"center",SM);}else{line(ctx,x-w/2+10,y-40+(i-1)*40,x+w/2,y-40+(i-1)*40,"#d98b3a",6);}}
  else{ctx.save();ctx.translate(x,y);if(t==="cell"&&i%2)ctx.rotate(Math.PI);const pts=[...Array(6)].map((_,k)=>[18*Math.cos(k*Math.PI/3),18*Math.sin(k*Math.PI/3)]);poly(ctx,pts,"#c8e6c9",C.g,2);text(ctx,"O",0,-6,C.coralD,"center","700 10px Inter");ctx.restore();}
  if(joined&&t!=="tri"){line(ctx,x-w+18,y,x-18,y,C.coralD,3);text(ctx,"H₂O ↑",x-w/2,y-30,C.blue,"center",SM);}
  if(t==="tri"&&joined)text(ctx,"H₂O ↑",x,y-58+(i-1)*40,C.blue,"center",SM);}
 r.innerText=`${m} bond${m===1?"":"s"} made by condensation → ${m} water molecule${m===1?"":"s"} released.\n${{starch:"α-glucose forms coiled starch (amylose) or branched glycogen: compact energy stores.",cell:"β-glucose monomers are flipped alternately, giving straight chains that H-bond into strong microfibrils.",prot:"Amino acids join by peptide bonds (between –COOH and –NH₂).",tri:"Each fatty acid joins glycerol by an ester bond: 3 water molecules released in total."}[t]}`;};o.redraw();}};

/* Enzyme inhibition */
A.inhibition={title:"Enzyme kinetics & inhibitors",help:"Rate rises with substrate concentration until all active sites are busy (Vmax). Competitive inhibitors can be outcompeted by more substrate; non-competitive ones can't.",
init(el){const o=canvas(el,290);const v=controls(el,[{id:"i",label:"Inhibitor",options:[["none","None"],["comp","Competitive"],["non","Non-competitive"]],value:"comp"},{id:"e",label:"Enzyme concentration",min:0.5,max:2,step:0.1,value:1}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const V=10*v.e,K=2;const f={none:S=>V*S/(K+S),comp:S=>V*S/(K*3+S),non:S=>V*0.5*S/(K+S)};const P=plot(o,0,20,0,22,44);P.axes("substrate concentration","rate",[2,2]);P.fn(f.none,C.g3,2,0,20);if(v.i!=="none")P.fn(f[v.i],C.coral,3,0,20);
 r.innerText=`Grey: no inhibitor. ${v.i==="comp"?"Competitive: binds the active site; same Vmax at high [S] because substrate outcompetes it.":v.i==="non"?"Non-competitive: binds elsewhere (allosteric site), changes the active site shape; Vmax drops, adding substrate doesn't help.":"Rate is limited by substrate at low [S] and by enzyme at high [S]."}\nMore enzyme raises Vmax (now ${V.toFixed(0)}).`;};o.redraw();}};

/* DNA replication */
A.dnarep={title:"Semi-conservative DNA replication",help:"Helicase unzips the double helix (breaking hydrogen bonds). Free nucleotides pair with each exposed strand (A–T, C–G); DNA polymerase joins them. Each new molecule keeps one old strand.",
init(el){const o=canvas(el,260);const r=readout(el);let t=0;const seq="ATGCGTACCTGAGCTA".split("");const comp={A:"T",T:"A",C:"G",G:"C"};const col={A:"#e5484d",T:"#f2ad4b",C:"#2f6fd6",G:"#3aa676"};
buttons(el,[["↺ Replay",()=>t=0,"coral"]]);
o.redraw=()=>{clear(o);const ctx=o.ctx;const n=seq.length,w=(o.W-60)/n;const fork=Math.min(n,t*2.2);
 for(let i=0;i<n;i++){const x=30+i*w+w/2;const open=i<fork;const gap=open?60:14;const yt=o.H/2-gap,yb=o.H/2+gap;
  dot(ctx,x,yt,col[seq[i]],9);text(ctx,seq[i],x,yt+4,"#fff","center","700 10px Inter");dot(ctx,x,yb,col[comp[seq[i]]],9);text(ctx,comp[seq[i]],x,yb+4,"#fff","center","700 10px Inter");
  if(!open)line(ctx,x,yt+9,x,yb-9,"rgba(0,0,0,.25)",1,[2,2]);
  if(open&&i<fork-1.5){dot(ctx,x,yt+26,col[comp[seq[i]]],8);ctx.strokeStyle="rgba(0,0,0,.6)";ctx.strokeRect(x-8,yt+18,16,16);dot(ctx,x,yb-26,col[seq[i]],8);}}
 if(fork<n){const fx=30+fork*w;dot(ctx,fx,o.H/2,"#7b5ea7",14);text(ctx,"helicase",fx,o.H/2+4,"#fff","center","700 8px Inter");}
 r.innerText=`Each daughter molecule = one original strand (outer) + one new strand (boxed, inner). That's semi-conservative replication.\nComplementary base pairing: A–T (2 H-bonds), C–G (3 H-bonds).`;};
loop(o,dt=>{t+=dt;o.redraw();});}};

/* Protein synthesis */
const CODON={AUG:"Met",UUU:"Phe",UUC:"Phe",GGC:"Gly",GCU:"Ala",UGG:"Trp",AAA:"Lys",GAA:"Glu",CUG:"Leu",UAA:"STOP",UAG:"STOP",UGA:"STOP",CGU:"Arg",ACU:"Thr",GAU:"Asp",UCU:"Ser"};
A.proteinsynth={title:"Protein synthesis: transcription & translation",help:"Transcription copies a gene into mRNA in the nucleus (T → U). At a ribosome, each codon (3 bases) is matched by a tRNA anticodon carrying one amino acid.",
init(el){const o=canvas(el,250);const v=controls(el,[{id:"g",label:"Gene (DNA template read as coding strand)",options:[["ATGTTTGGCAAAGAATAA","ATG TTT GGC AAA GAA TAA"],["ATGCTGTGGGATTCTTGA","ATG CTG TGG GAT TCT TGA"],["ATGGCTCGTACTTAG","ATG GCT CGT ACT TAG"]],value:"ATGTTTGGCAAAGAATAA"}],()=>{t=0;});const r=readout(el);let t=0;
o.redraw=()=>{clear(o);const ctx=o.ctx;const dna=v.g;const mrna=dna.replace(/T/g,"U");const cods=mrna.match(/.{3}/g);const step=Math.min(cods.length,Math.floor(t/1.2));
 text(ctx,"DNA:  "+dna.match(/.{3}/g).join(" "),20,30,C.ink,"left","600 14px 'JetBrains Mono',monospace");text(ctx,"mRNA: "+cods.join(" "),20,56,C.coralD,"left","600 14px 'JetBrains Mono',monospace");
 const w=Math.min(70,(o.W-40)/cods.length);cods.forEach((c,i)=>{const x=20+i*w;ctx.fillStyle=i<step?"#fdeee9":"#fff";ctx.fillRect(x,90,w-6,30);ctx.strokeStyle=C.g;ctx.strokeRect(x,90,w-6,30);text(ctx,c,x+(w-6)/2,110,C.ink,"center","700 13px 'JetBrains Mono'");
  if(i<step){const aa=CODON[c]||"?";dot(ctx,x+(w-6)/2,170,aa==="STOP"?"#999":C.g2,18);text(ctx,aa,x+(w-6)/2,174,"#fff","center","700 10px Inter");if(i>0&&aa!=="STOP"&&CODON[cods[i-1]]!=="STOP")line(ctx,x-w/2-3,170,x+(w-6)/2-18,170,C.g,3);}});
 if(step<cods.length){const x=20+step*w;ctx.strokeStyle=C.purple;ctx.lineWidth=3;ctx.strokeRect(x-6,80,w+6,50);text(ctx,"ribosome",x+w/2,145,C.purple,"center",SM);}
 r.innerText=`Polypeptide: ${cods.slice(0,step).map(c=>CODON[c]).filter(a=>a!=="STOP").join("–")||"…"}\nStart codon AUG (Met); a stop codon ends translation. The code is triplet, non-overlapping, degenerate and universal.`;};
loop(o,dt=>{t+=dt;if(t>12)t=0;o.redraw();});}};

/* Oxygen dissociation curve */
A.dissociation={title:"Haemoglobin: oxygen dissociation curve & Bohr shift",help:"Haemoglobin loads oxygen in the lungs (high pO₂) and unloads in tissues (low pO₂). More CO₂ shifts the curve right: more O₂ is released where it's needed.",
init(el){const o=canvas(el,300);const v=controls(el,[{id:"co2",label:"CO₂ level (Bohr shift)",min:0,max:2,step:0.1,value:0},{id:"p",label:"pO₂ in tissue (kPa)",min:1,max:13,step:0.5,value:4},{id:"fetal",label:"Compare",options:[["0","None"],["1","Fetal haemoglobin"],["2","Lugworm / llama (high affinity)"]],value:"0"}],()=>o.redraw());const r=readout(el);
const sat=(p,p50)=>100*Math.pow(p,2.7)/(Math.pow(p,2.7)+Math.pow(p50,2.7));
o.redraw=()=>{clear(o);const P=plot(o,0,14,0,105,44);P.axes("pO₂ / kPa","% saturation",[2,20]);const p50=3.5+v.co2;P.fn(p=>sat(p,3.5),C.g3,1.5,0,14);P.fn(p=>sat(p,p50),C.coral,3,0,14);if(v.fetal!=="0")P.fn(p=>sat(p,v.fetal==="1"?2.5:1.8),C.blue,2,0,14);
 const a=sat(12,p50),b=sat(v.p,p50);P.dot(12,a,C.g,5,"lungs");P.dot(v.p,b,C.coralD,6,"tissue");
 r.innerText=`Loaded in lungs: ${a.toFixed(0)}%. In tissue: ${b.toFixed(0)}% → ${(a-b).toFixed(0)}% of the oxygen is unloaded.\nS-shape: cooperative binding (each O₂ makes the next bind more easily).${v.fetal==="1"?" Fetal Hb: curve to the left so it can take O₂ from the mother's blood.":""}`;};o.redraw();}};

/* Chi-squared */
A.chisquared={title:"Chi-squared test",help:"Compare observed numbers with what your genetic cross predicts. If χ² is below the critical value, the difference is due to chance.",
init(el){const o=canvas(el,250);const v=controls(el,[{id:"r",label:"Expected ratio",options:[["3:1","3 : 1 (monohybrid)"],["9:3:3:1","9 : 3 : 3 : 1 (dihybrid)"],["1:1","1 : 1 (test cross)"]],value:"9:3:3:1"},{id:"o1",label:"Observed 1",min:0,max:400,step:1,value:315},{id:"o2",label:"Observed 2",min:0,max:400,step:1,value:108},{id:"o3",label:"Observed 3",min:0,max:400,step:1,value:101},{id:"o4",label:"Observed 4",min:0,max:400,step:1,value:32}],()=>o.redraw());const r=readout(el);
const crit={1:3.84,2:5.99,3:7.81};
o.redraw=()=>{clear(o);const ctx=o.ctx;const ra=v.r.split(":").map(Number);const obs=[v.o1,v.o2,v.o3,v.o4].slice(0,ra.length);const N=obs.reduce((a,b)=>a+b,0);const tot=ra.reduce((a,b)=>a+b,0);const exp=ra.map(x=>N*x/tot);
 let chi=0;obs.forEach((x,i)=>chi+=exp[i]?(x-exp[i])**2/exp[i]:0);const df=ra.length-1;const top=Math.max(...obs,...exp)*1.15||1;const P=plot(o,-0.6,ra.length-0.4,0,top,44);P.axes("","number",[1,KIT.nice(top)]);const w=(P.X(1)-P.X(0))*0.3;
 obs.forEach((x,i)=>{ctx.fillStyle=C.coral;ctx.fillRect(P.X(i)-w,P.Y(x),w,P.Y(0)-P.Y(x));ctx.fillStyle=C.g3;ctx.fillRect(P.X(i),P.Y(exp[i]),w,P.Y(0)-P.Y(exp[i]));});text(ctx,"observed (coral) · expected (green)",o.W-10,20,C.muted,"right",SM);
 r.innerText=`χ² = Σ(O − E)²/E = ${chi.toFixed(2)}, degrees of freedom = ${df}, critical value (p = 0.05) = ${crit[df]}\n${chi<crit[df]?"χ² < critical value: accept the null hypothesis. The difference is due to chance.":"χ² > critical value: reject the null hypothesis. Something else is going on (e.g. linkage)."}`;};o.redraw();}};

/* PCR + gel */
A.gel={title:"PCR & gel electrophoresis",help:"PCR doubles the DNA every cycle (denature 95 °C, anneal ~55 °C, extend 72 °C). In a gel, DNA (negative) moves towards the positive electrode; smaller fragments travel further.",
init(el){const o=canvas(el,280);const v=controls(el,[{id:"c",label:"PCR cycles",min:0,max:30,step:1,value:10},{id:"run",label:"Gel run time",min:0,max:10,step:0.5,value:6}],()=>o.redraw());const r=readout(el);
const LANES=[["Ladder",[100,200,400,800,1600]],["Crime scene",[300,650,1200]],["Suspect A",[250,700,1100]],["Suspect B",[300,650,1200]]];
o.redraw=()=>{clear(o);const ctx=o.ctx;ctx.fillStyle="#eef3f6";ctx.fillRect(o.W*0.35,20,o.W*0.62,o.H-40);ctx.strokeStyle=C.g;ctx.strokeRect(o.W*0.35,20,o.W*0.62,o.H-40);text(ctx,"− wells",o.W*0.35+6,16,C.ink,"left",SM);text(ctx,"+",o.W*0.97,o.H-6,C.coralD,"right",B);
 const lw=o.W*0.62/LANES.length;LANES.forEach(([n,frags],i)=>{const x=o.W*0.35+lw*i+lw/2;ctx.fillStyle="#555";ctx.fillRect(x-14,26,28,6);text(ctx,n,x,o.H-6,C.ink,"center","600 10px Inter");frags.forEach(f=>{const d=v.run*(o.H-80)/10*(1-Math.log(f)/Math.log(2500))*1.6;ctx.fillStyle=`rgba(124,58,237,${Math.min(1,0.2+v.c/20)})`;ctx.fillRect(x-14,32+Math.min(o.H-80,d),28,5);});});
 const P=plot({ctx,W:o.W*0.32,H:o.H},0,30,0,30,40);P.axes("cycles","log₂ copies",[5,5]);P.fn(c=>c,C.coral,2.5,0,v.c);P.dot(v.c,v.c,C.coralD,5);
 r.innerText=`After ${v.c} cycles: 2^${v.c} = ${Math.pow(2,v.c).toLocaleString()} copies of the target sequence.\nThe crime scene profile matches ${v.run>=3?"Suspect B":"… (run the gel longer to separate the bands)"}.`;};o.redraw();}};

/* Action potential */
A.actionpotential={title:"Action potential",help:"Na⁺ channels open → Na⁺ rushes in (depolarisation). Then K⁺ channels open → K⁺ leaves (repolarisation), briefly overshooting (hyperpolarisation). The refractory period stops impulses travelling backwards.",
init(el){const o=canvas(el,290);const v=controls(el,[{id:"s",label:"Stimulus strength",min:0,max:10,step:1,value:6}],()=>{});const r=readout(el);let t=-2;
buttons(el,[["⚡ Stimulate",()=>t=0,"coral"]]);
const Vm=(t,s)=>{if(t<0)return -70;if(s<4)return -70+s*3*Math.exp(-t/0.5);if(t<0.5)return -70+15*t/0.5;if(t<1)return -55+95*(t-0.5)/0.5;if(t<2)return 40-120*(t-1);if(t<3)return -80+10*(t-2);return -70;};
o.redraw=()=>{clear(o);const P=plot(o,-1,5,-90,50,44);P.axes("time / ms","mV",[1,20]);P.fn(x=>Vm(x,v.s),C.g3,1.5,-1,5);P.fn(x=>Vm(x,v.s),C.coral,3,-1,Math.min(5,t));line(o.ctx,P.X(-1),P.Y(-55),P.X(5),P.Y(-55),C.purple,1,[4,4]);text(o.ctx,"threshold −55 mV",P.X(5)-4,P.Y(-55)-6,C.purple,"right",SM);
 const ph=t<0?"Resting potential −70 mV (Na⁺/K⁺ pump: 3 Na⁺ out, 2 K⁺ in)":v.s<4?"Stimulus below threshold: no action potential (all-or-nothing)":t<1?"Depolarisation: voltage-gated Na⁺ channels open, Na⁺ diffuses in":t<2?"Repolarisation: Na⁺ channels close, K⁺ channels open, K⁺ diffuses out":t<3?"Hyperpolarisation, then back to rest (refractory period)":"Back to resting potential";
 r.innerText=ph+"\nA bigger stimulus gives MORE impulses per second, not bigger ones. Myelin speeds conduction (saltatory).";};
loop(o,dt=>{t+=dt*1.5;o.redraw();});}};

/* Sarcomere */
A.sarcomere={title:"Sliding filament theory",help:"Ca²⁺ exposes binding sites on actin. Myosin heads bind, pull (power stroke) and detach using ATP. Filaments slide over each other: the sarcomere, I band and H zone shorten; the A band stays the same.",
init(el){const o=canvas(el,250);const v=controls(el,[{id:"c",label:"Contraction",min:0,max:1,step:0.01,value:0.4}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const ctx=o.ctx;const c=v.c;const L=o.W*0.8*(1-0.3*c);const x0=o.W/2-L/2,x1=o.W/2+L/2,cy=o.H/2;line(ctx,x0,cy-70,x0,cy+70,C.g,4);line(ctx,x1,cy-70,x1,cy+70,C.g,4);text(ctx,"Z",x0,cy-78,C.g,"center",B);text(ctx,"Z",x1,cy-78,C.g,"center",B);
 const act=o.W*0.25;[-1,1].forEach(s=>{for(let k=-1;k<=1;k++){const y=cy+k*40;line(ctx,s<0?x0:x1,y,s<0?x0+act:x1-act,y,"#e5484d",3);}});
 const my=o.W*0.32;for(let k=-1;k<=0;k++){const y=cy+20+k*40;line(ctx,o.W/2-my/2,y,o.W/2+my/2,y,C.blue,7);for(let h=0;h<8;h++){const hx=o.W/2-my/2+h*my/7;line(ctx,hx,y,hx+(hx<o.W/2?-6:6),y-10+((Date.now()/150+h)%2>1?3:0),C.blue,2);}}
 const A=my,I=(L-my)/2-(act-my/2)*0+Math.max(0,(L/2-act)),H=Math.max(0,my-2*(act-(o.W*0.8-L)/2)*0+ (L-2*act));
 r.innerText=`Sarcomere length ${(L/o.W*3).toFixed(2)} µm (illustrative). A band (myosin length) constant; I band and H zone ${c>0.05?"shorter":"at rest"}.\nNo ATP → heads can't detach → rigor mortis.`;};o.redraw();}};

/* Tropism */
A.tropism={title:"Phototropism & auxin (IAA)",help:"Light from one side makes IAA move to the shaded side of the shoot. There it stimulates cell elongation, so the shoot bends towards the light. In roots, IAA inhibits elongation.",
init(el){const o=canvas(el,260);const v=controls(el,[{id:"l",label:"Light from",options:[["left","Left"],["top","Above"],["right","Right"]],value:"right"}],()=>{t=0;});const r=readout(el);let t=0;
o.redraw=()=>{clear(o);const ctx=o.ctx;const dir=v.l==="left"?-1:v.l==="right"?1:0;const bend=Math.min(1,t/4)*dir*0.6;const bx=o.W/2,by=o.H-20;
 ctx.fillStyle="#8a6a4a";ctx.fillRect(bx-60,by,120,20);ctx.strokeStyle="#4a8a3a";ctx.lineWidth=10;ctx.lineCap="round";ctx.beginPath();ctx.moveTo(bx,by);ctx.quadraticCurveTo(bx,by-80,bx+bend*120,by-170);ctx.stroke();
 for(let i=0;i<6;i++){const y=by-20-i*25;const x=bx+bend*120*Math.pow((by-y)/170,2);dot(ctx,x+(dir===0?0:-dir*8),y,C.coralD,3.5);}
 const lx=dir<0?30:dir>0?o.W-30:o.W/2,ly=dir===0?20:60;dot(ctx,lx,ly,"#f6c445",16);for(let k=0;k<5;k++)arrow(ctx,lx-dir*20,ly+(dir===0?20:k*8-16),lx-dir*70,ly+(dir===0?60:k*8-16),"#f6c445");
 r.innerText=dir?`Light from the ${v.l}: auxin (coral dots) gathers on the shaded side → those cells elongate more → the shoot bends towards the light.`:"Light from above: auxin spreads evenly, so the shoot grows straight up.";};
loop(o,dt=>{t+=dt;o.redraw();});}};
})();
