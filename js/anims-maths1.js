/* GCSE Maths animations, part 1: number, algebra, ratio & proportion */
(function(){
const {C,canvas,controls,readout,buttons,loop,plot,clear,r2,r3,text,arrow,drag,poly,line,dot,arc,gcd,frac}=KIT;
const A=window.ANIMS;
const B="600 14px Inter, sans-serif", BIG="700 20px Inter, sans-serif";

/* Rounding on a zoomed number line */
A.rounding={title:"Rounding on a number line",help:"Choose a number and how to round it. The number line zooms in on the two possible answers. Whichever is closer wins, and halfway rounds up.",
init(el){const o=canvas(el,230);const v=controls(el,[{id:"x",label:"Number",min:0,max:99.99,step:0.01,value:37.46},{id:"sc",label:"Scale the number by",options:[["1","× 1"],["1000","× 1000"],["0.001","× 0.001"]],value:"1"},{id:"mode",label:"Round to",options:[["dp","decimal places"],["sf","significant figures"]],value:"dp"},{id:"k",label:"How many",min:0,max:4,step:1,value:1}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const ctx=o.ctx;const x=v.x*+v.sc;let step;
 if(v.mode==="dp")step=Math.pow(10,-v.k);else{const k=Math.max(1,v.k);const e=Math.floor(Math.log10(Math.abs(x)||1));step=Math.pow(10,e-k+1);}
 const lo=Math.floor(x/step+1e-9)*step,hi=lo+step,mid=lo+step/2,res=(x-lo)>=step/2-1e-12?hi:lo;
 const L=60,R=o.W-60,y=o.H/2,X=t=>L+(t-lo)/step*(R-L);
 line(ctx,L-30,y,R+30,y,C.g,2);
 for(let i=0;i<=10;i++){const xx=L+(R-L)*i/10;line(ctx,xx,y-(i%5?6:12),xx,y+(i%5?6:12),C.g,1.5);}
 const fmt=t=>{const d=Math.max(0,-Math.floor(Math.log10(step))+1);return(+t.toFixed(Math.min(10,d+2))).toString();};
 text(ctx,fmt(lo),L,y+32,C.g,"center",B);text(ctx,fmt(hi),R,y+32,C.g,"center",B);text(ctx,"halfway "+fmt(mid),X(mid),y+52,C.muted,"center");
 line(ctx,X(mid),y-30,X(mid),y+16,C.muted,1.5,[4,4]);
 dot(ctx,X(x),y,C.coralD,8);text(ctx,String(+x.toPrecision(10)),X(x),y-24,C.coralD,"center",BIG);
 arrow(ctx,X(x),y-40,X(res)+(res===hi?-6:6),y-62,C.blue);text(ctx,"rounds to "+fmt(res),X(res),y-70,C.blue,"center",B);
 const d=v.mode==="dp"?`${v.k} d.p.`:`${Math.max(1,v.k)} s.f.`;
 r.innerText=`${+x.toPrecision(10)} to ${d} = ${fmt(res)}\nError interval: ${fmt(res-step/2)} ≤ x < ${fmt(res+step/2)}`;};o.redraw();}};

/* Fractions, decimals, percentages */
A.fractionbar={title:"Fraction ↔ decimal ↔ percentage",help:"Change the numerator and denominator. The bar and the pie show the same amount three ways.",
init(el){const o=canvas(el,250);const v=controls(el,[{id:"n",label:"Numerator",min:0,max:24,step:1,value:3},{id:"d",label:"Denominator",min:1,max:24,step:1,value:8}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const ctx=o.ctx;const {n,d}=v;const f=n/d;
 const bx=30,bw=o.W*0.55,by=60,bh=50;for(let i=0;i<Math.max(d,n);i++){const whole=Math.floor(i/d),k=i%d;const x=bx+k*bw/d,y=by+whole*(bh+14);ctx.fillStyle=i<n?C.coral:"#fff";ctx.fillRect(x,y,bw/d,bh);ctx.strokeStyle=C.g;ctx.lineWidth=1.5;ctx.strokeRect(x,y,bw/d,bh);}
 text(ctx,"Fraction bar (each whole is split into "+d+")",bx,40,C.muted);
 const cx=o.W*0.8,cy=o.H/2,R=Math.min(90,o.H/2-20);ctx.fillStyle="#fff";ctx.beginPath();ctx.arc(cx,cy,R,0,7);ctx.fill();
 arc(ctx,cx,cy,R,-Math.PI/2,-Math.PI/2+2*Math.PI*Math.min(f,1),C.g,1,C.coral);
 for(let k=0;k<d;k++){const a=-Math.PI/2+k*2*Math.PI/d;line(ctx,cx,cy,cx+R*Math.cos(a),cy+R*Math.sin(a),C.g,1);}ctx.strokeStyle=C.g;ctx.lineWidth=2;ctx.beginPath();ctx.arc(cx,cy,R,0,7);ctx.stroke();
 let dec=String(+f.toFixed(6));const g=gcd(n,d);let dd=d/g;while(dd%2===0)dd/=2;while(dd%5===0)dd/=5;const rec=dd!==1;
 r.innerText=`${n}/${d} = ${frac(n,d)} (simplest form)   = ${rec?f.toFixed(6)+"… (recurring)":dec}   = ${r3(f*100)}%\n${rec?"The denominator (simplified) has a prime factor other than 2 or 5, so the decimal recurs.":"The simplified denominator only has factors 2 and 5, so the decimal terminates."}`;};o.redraw();}};

/* Compound interest / depreciation with multipliers */
A.compound={title:"Multipliers: compound interest & depreciation",help:"Each year the amount is multiplied by the same multiplier. Compare compound with simple interest.",
init(el){const o=canvas(el,280);const v=controls(el,[{id:"P",label:"Start amount £",min:100,max:5000,step:100,value:1000},{id:"rate",label:"Rate % per year",min:-30,max:30,step:0.5,value:5},{id:"n",label:"Years",min:1,max:15,step:1,value:8},{id:"cmp",label:"Compare with simple interest",options:[["1","Show"],["0","Hide"]],value:"1"}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const {P,rate,n}=v;const m=1+rate/100;const vals=[...Array(n+1)].map((_,k)=>P*Math.pow(m,k));const simp=[...Array(n+1)].map((_,k)=>P*(1+rate/100*k));const top=Math.max(...vals,...simp)*1.1;
 const pl=plot(o,-0.6,n+0.6,0,top,50);pl.axes("","£",[1,KIT.nice(top)]);KIT.text(o.ctx,"year",o.W-14,o.H-3,C.ink,"right","600 13px Inter, sans-serif");const ctx=o.ctx;const w=(pl.X(1)-pl.X(0))*0.6;
 vals.forEach((y,k)=>{ctx.fillStyle=k===n?C.coralD:C.coral;ctx.fillRect(pl.X(k)-w/2,pl.Y(y),w,pl.Y(0)-pl.Y(y));});
 if(v.cmp==="1"){ctx.strokeStyle=C.blue;ctx.lineWidth=2;ctx.beginPath();simp.forEach((y,k)=>k?ctx.lineTo(pl.X(k),pl.Y(y)):ctx.moveTo(pl.X(k),pl.Y(y)));ctx.stroke();}
 r.innerText=`Multiplier = 1 ${rate>=0?"+":"−"} ${Math.abs(rate)}/100 = ${r3(m)}\nAfter ${n} years: £${P} × ${r3(m)}^${n} = £${vals[n].toFixed(2)}${v.cmp==="1"?`   (simple interest, blue line: £${simp[n].toFixed(2)})`:""}`;};o.redraw();}};

/* Index laws as cancelling tokens */
A.indices={title:"Laws of indices",help:"aᵐ × aⁿ: count the a's. A negative power puts the a's on the bottom, and each top a cancels one bottom a.",
init(el){const o=canvas(el,250);const v=controls(el,[{id:"a",label:"Base a",min:2,max:10,step:1,value:2},{id:"m",label:"m",min:-4,max:5,step:1,value:3},{id:"n",label:"n",min:-4,max:5,step:1,value:-2},{id:"op",label:"Law",options:[["mul","aᵐ × aⁿ"],["div","aᵐ ÷ aⁿ"],["pow","(aᵐ)ⁿ"]],value:"mul"}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const ctx=o.ctx;const {a,m,n,op}=v;
 let top=0,bot=0,res;if(op==="mul"){res=m+n;}else if(op==="div"){res=m-n;}else res=m*n;
 const nn=op==="div"?-n:n;
 if(op!=="pow"){top=Math.max(m,0)+Math.max(nn,0);bot=Math.max(-m,0)+Math.max(-nn,0);}else{top=Math.max(res,0);bot=Math.max(-res,0);}
 const cancel=Math.min(top,bot);const sz=Math.min(38,(o.W-40)/Math.max(top,bot,1)-6);
 const row=(count,y,col)=>{for(let i=0;i<count;i++){const x=20+i*(sz+6);ctx.fillStyle=i<cancel?"#e9eeec":col;ctx.fillRect(x,y,sz,sz);ctx.strokeStyle=C.g;ctx.strokeRect(x,y,sz,sz);text(ctx,String(a),x+sz/2,y+sz/2+6,i<cancel?C.muted:"#fff","center",B);if(i<cancel)line(ctx,x,y+sz,x+sz,y,C.coralD,2);}};
 text(ctx,"top (multiply)",20,30,C.muted);row(top,40,C.g2);line(ctx,15,110,o.W-15,110,C.g,2);text(ctx,"bottom (divide)",20,132,C.muted);row(bot,140,C.coral);
 const law={mul:`a^m × a^n = a^(m+n): ${a}^${m} × ${a}^${n} = ${a}^${res}`,div:`a^m ÷ a^n = a^(m−n): ${a}^${m} ÷ ${a}^${n} = ${a}^${res}`,pow:`(a^m)^n = a^(mn): (${a}^${m})^${n} = ${a}^${res}`}[op];
 r.innerText=`${law} = ${res>=0?Math.pow(a,res):"1/"+Math.pow(a,-res)}\n${res<0?"Negative power → reciprocal (the a's end up on the bottom).":res===0?"Everything cancels: a⁰ = 1.":"Fractional powers: a^(1/2) = √a, a^(2/3) = (∛a)²."}`;};o.redraw();}};

/* Surds: pull out square factors */
A.surds={title:"Simplifying surds",help:"√n = √(k² × m) = k√m. The grid shows n split into k × k blocks of m.",
init(el){const o=canvas(el,260);const v=controls(el,[{id:"n",label:"n",min:2,max:300,step:1,value:72}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const ctx=o.ctx;const n=v.n;let k=1;for(let i=1;i*i<=n;i++)if(n%(i*i)===0)k=i;const m=n/(k*k);
 const s=Math.min(48,(o.H-50)/k,(o.W*0.55)/k);const x0=20,y0=30;
 for(let i=0;i<k;i++)for(let j=0;j<k;j++){ctx.fillStyle=(i+j)%2?C.g3:"#a7d3c4";ctx.fillRect(x0+i*s,y0+j*s,s-2,s-2);if(s>22)text(ctx,String(m),x0+i*s+s/2-1,y0+j*s+s/2+5,C.g,"center",s>34?B:"11px Inter");}
 text(ctx,`${k} × ${k} grid of blocks worth ${m}: total ${n}`,x0,y0-10,C.muted);
 const tx=Math.max(x0+k*s+30,o.W*0.6);text(ctx,`√${n}`,tx,80,C.g,"left","700 34px Inter");text(ctx,`= √(${k*k} × ${m})`,tx,120,C.ink,"left",BIG);text(ctx,`= ${k===1?"":k}${m===1?"":"√"+m}`,tx,160,C.coralD,"left","700 30px Inter");
 r.innerText=k===1?`${n} has no square factor bigger than 1, so √${n} is already simplest.`:m===1?`${n} is a square number: √${n} = ${k}.`:`Largest square factor of ${n} is ${k*k}. √${n} = √${k*k} × √${m} = ${k}√${m} ≈ ${r3(Math.sqrt(n))}`;};o.redraw();}};

/* Prime factor trees, HCF and LCM Venn */
const factors=n=>{const f=[];let x=n;for(let p=2;p*p<=x;p++)while(x%p===0){f.push(p);x/=p;}if(x>1)f.push(x);return f;};
A.factortree={title:"Prime factor trees, HCF & LCM",help:"Each number splits until only primes are left. Shared primes go in the middle of the Venn diagram.",
init(el){const o=canvas(el,330);const v=controls(el,[{id:"a",label:"First number",min:2,max:360,step:1,value:84},{id:"b",label:"Second number",min:2,max:360,step:1,value:120}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const ctx=o.ctx;
 const tree=(n,x0,w)=>{const f=factors(n);let cur=n,y=24,x=x0+w/2;f.forEach((p,i)=>{if(i===f.length-1){text(ctx,String(cur),x,y,C.coralD,"center",B);return;}const nx=x+Math.min(30,w/6);line(ctx,x,y+6,x-22,y+30,C.g3,1.5);line(ctx,x,y+6,nx,y+30,C.g3,1.5);text(ctx,String(cur),x,y,C.g,"center",B);ctx.beginPath();ctx.strokeStyle=C.coral;ctx.arc(x-22,y+38,11,0,7);ctx.stroke();text(ctx,String(p),x-22,y+43,C.coralD,"center",B);cur/=p;x=nx;y+=34;});};
 const half=o.W*0.25;tree(v.a,0,half);tree(v.b,half,half);
 const fa=factors(v.a),fb=factors(v.b);const both=[],ra=[...fa],rb=[...fb];for(let i=ra.length-1;i>=0;i--){const j=rb.indexOf(ra[i]);if(j>=0){both.push(ra[i]);ra.splice(i,1);rb.splice(j,1);}}
 const cx=o.W*0.73,cy=o.H/2,R=Math.min(95,o.H/2-25);ctx.globalAlpha=.25;ctx.fillStyle=C.blue;ctx.beginPath();ctx.arc(cx-R*0.55,cy,R,0,7);ctx.fill();ctx.fillStyle=C.coral;ctx.beginPath();ctx.arc(cx+R*0.55,cy,R,0,7);ctx.fill();ctx.globalAlpha=1;
 text(ctx,String(v.a),cx-R*1.2,cy-R+4,C.blue,"center",B);text(ctx,String(v.b),cx+R*1.2,cy-R+4,C.coralD,"center",B);
 const list=(arr,x)=>arr.forEach((p,i)=>text(ctx,String(p),x,cy-((arr.length-1)*20)/2+i*20+5,C.ink,"center",B));list(ra,cx-R*0.95);list(both,cx);list(rb,cx+R*0.95);
 const prod=a=>a.reduce((x,y)=>x*y,1);const hcf=prod(both),lcm=prod(both)*prod(ra)*prod(rb);
 const pw=f=>{const c={};f.forEach(p=>c[p]=(c[p]||0)+1);return Object.entries(c).map(([p,k])=>k>1?`${p}${"⁰¹²³⁴⁵⁶⁷⁸⁹"[k]}`:p).join(" × ");};
 r.innerText=`${v.a} = ${pw(fa)}    ${v.b} = ${pw(fb)}\nHCF = middle = ${both.join(" × ")||"1"} = ${hcf}    LCM = everything = ${lcm}`;};o.redraw();}};

/* Upper and lower bounds */
A.bounds={title:"Upper & lower bounds in calculations",help:"Each rounded value hides an interval. Pick the extremes that make the answer biggest or smallest.",
init(el){const o=canvas(el,250);const v=controls(el,[{id:"a",label:"a",min:1,max:50,step:0.1,value:7.2},{id:"b",label:"b",min:1,max:50,step:0.1,value:3.4},{id:"acc",label:"Both rounded to",options:[["0.1","1 decimal place"],["1","the nearest whole number"],["10","the nearest 10"]],value:"0.1"},{id:"op",label:"Calculation",options:[["+","a + b"],["-","a − b"],["*","a × b"],["/","a ÷ b"]],value:"/"}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const ctx=o.ctx;const h=+v.acc/2;const a=Math.round(v.a/+v.acc)*+v.acc,b=Math.round(v.b/+v.acc)*+v.acc;const al=a-h,au=a+h,bl=b-h,bu=b+h;
 const f={"+":(x,y)=>x+y,"-":(x,y)=>x-y,"*":(x,y)=>x*y,"/":(x,y)=>x/y}[v.op];
 const c=[[al,bl],[al,bu],[au,bl],[au,bu]].map(([x,y])=>({x,y,z:f(x,y)}));const mx=c.reduce((p,q)=>q.z>p.z?q:p),mn=c.reduce((p,q)=>q.z<p.z?q:p);
 const bar=(y,lo,hi,val,lab,col)=>{const L=150,R=o.W-30,sc=Math.max(au,bu,mx.z)*1.05,mi=Math.min(0,mn.z);const X=t=>L+(t-mi)/(sc-mi)*(R-L);line(ctx,L,y,R,y,C.grid,2);ctx.fillStyle=col;ctx.globalAlpha=.3;ctx.fillRect(X(lo),y-10,Math.max(2,X(hi)-X(lo)),20);ctx.globalAlpha=1;dot(ctx,X(val),y,col,5);text(ctx,lab,20,y+5,C.ink,"left",B);text(ctx,r3(lo),X(lo),y+26,col,"center");text(ctx,r3(hi),X(hi),y-16,col,"center");};
 const fmt=x=>+x.toFixed(4);
 bar(50,al,au,a,`a = ${fmt(a)}`,C.blue);bar(120,bl,bu,b,`b = ${fmt(b)}`,C.g2);bar(195,mn.z,mx.z,f(a,b),"answer",C.coralD);
 const sym={"+":"+","-":"−","*":"×","/":"÷"}[v.op];
 r.innerText=`a is in [${fmt(al)}, ${fmt(au)}), b is in [${fmt(bl)}, ${fmt(bu)})\nUpper bound = ${fmt(mx.x)} ${sym} ${fmt(mx.y)} = ${r3(mx.z)}    Lower bound = ${fmt(mn.x)} ${sym} ${fmt(mn.y)} = ${r3(mn.z)}`;};o.redraw();}};

/* Expanding brackets with an area grid */
A.areagrid={title:"Expanding & factorising with an area grid",help:"(x + a)(x + b) is the area of a rectangle. The four pieces are x², ax, bx and ab. Red pieces are negative.",
init(el){const o=canvas(el,300);const v=controls(el,[{id:"a",label:"a",min:-6,max:6,step:1,value:3},{id:"b",label:"b",min:-6,max:6,step:1,value:2},{id:"k",label:"Coefficient of x in first bracket",min:1,max:3,step:1,value:1}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const ctx=o.ctx;const {a,b,k}=v;const X=110,u=14,x0=70,y0=40;
 const W1=X*k,W2=Math.abs(a)*u,H1=X,H2=Math.abs(b)*u;
 const cell=(x,y,w,h,lab,neg)=>{if(w<=0||h<=0)return;ctx.fillStyle=neg?"#ffd2c9":"#d3e9e0";ctx.fillRect(x,y,w,h);ctx.strokeStyle=C.g;ctx.lineWidth=2;ctx.strokeRect(x,y,w,h);text(ctx,lab,x+w/2,y+h/2+6,neg?C.coralD:C.g,"center",w<40||h<30?"600 12px Inter":B);};
 const sgn=n=>n<0?"−":"+";
 cell(x0,y0,W1,H1,`${k===1?"":k}x²`,false);cell(x0+W1,y0,W2,H1,`${a}x`,a<0);cell(x0,y0+H1,W1,H2,`${k*b}x`,b<0);cell(x0+W1,y0+H1,W2,H2,`${a*b}`,a*b<0);
 text(ctx,`${k===1?"":k}x`,x0+W1/2,y0-10,C.ink,"center",B);if(a)text(ctx,`${a}`,x0+W1+W2/2,y0-10,C.ink,"center",B);text(ctx,"x",x0-14,y0+H1/2,C.ink,"center",B);if(b)text(ctx,`${b}`,x0-14,y0+H1+H2/2+5,C.ink,"center",B);
 const B1=a+k*b,c=a*b;const ex=`${k===1?"":k}x² ${B1?`${sgn(B1)} ${Math.abs(B1)===1?"":Math.abs(B1)}x`:""} ${c?`${sgn(c)} ${Math.abs(c)}`:""}`;
 const bx=Math.max(x0+W1+W2+40,o.W*0.58);text(ctx,`(${k===1?"":k}x ${sgn(a)} ${Math.abs(a)})(x ${sgn(b)} ${Math.abs(b)})`,bx,110,C.ink,"left",BIG);text(ctx,"=",bx,145,C.ink,"left",BIG);text(ctx,ex,bx,180,C.coralD,"left",BIG);
 r.innerText=`Expand: multiply each term in one bracket by each term in the other, then collect the x terms (${a}x ${sgn(k*b)} ${Math.abs(k*b)}x = ${B1}x).\nFactorise backwards: find two numbers that multiply to ${k*c} and add to ${B1}${k>1?" (split the middle term)":""}.`;};o.redraw();}};

/* Balance scales for solving equations */
A.balance={title:"Solving equations on a balance",help:"Press 'Next step'. Whatever happens to one side happens to the other, so the scales stay level.",
init(el){const o=canvas(el,300);const r=readout(el);let eq,steps,si;
function gen(){const x=1+Math.floor(Math.random()*6),c=Math.floor(Math.random()*3),a=c+1+Math.floor(Math.random()*3),b=1+Math.floor(Math.random()*7),d=b+(a-c)*x;eq={a,b,c,d,x};
 const X=k=>k===1?"x":k+"x";steps=[{a,b,c,d,t:`Start: ${X(a)} + ${b} = ${c?X(c)+" + ":""}${d}`}];if(c)steps.push({a:a-c,b,c:0,d,t:`Take ${X(c)} from both sides: ${X(a-c)} + ${b} = ${d}`});if(b)steps.push({a:a-c,b:0,c:0,d:d-b,t:`Take ${b} from both sides: ${X(a-c)} = ${d-b}`});if(a-c>1)steps.push({a:1,b:0,c:0,d:(d-b)/(a-c),t:`Divide both sides by ${a-c}: x = ${(d-b)/(a-c)}`});si=0;o.redraw();}
buttons(el,[["Next step ▶",()=>{if(si<steps.length-1){si++;o.redraw();}},"coral"],["New equation",()=>gen()]]);
o.redraw=()=>{if(!steps)return;clear(o);const ctx=o.ctx;const s=steps[si];const cx=o.W/2,py=80;
 poly(ctx,[[cx,py],[cx-18,o.H-20],[cx+18,o.H-20]],C.g3);line(ctx,cx-o.W*0.4,py,cx+o.W*0.4,py,C.g,5);
 const pan=(side,ax,b)=>{const px=cx+side*o.W*0.22;line(ctx,px-o.W*0.17,py+8,px+o.W*0.17,py+8,C.g,3);let x=px-o.W*0.16;const sz=30;
  for(let i=0;i<ax;i++){ctx.fillStyle=C.coral;ctx.fillRect(x,py+10,sz,sz*1.4);text(ctx,"x",x+sz/2,py+38,"#fff","center",B);x+=sz+4;}
  for(let i=0;i<b;i++){const col=i%10;const row=Math.floor(i/10);dot(ctx,x+col*12+6,py+22+row*13,C.blue,5.5);}
  if(b)x+=Math.min(b,10)*12;};
 pan(-1,s.a,s.b);pan(1,s.c,s.d);
 text(ctx,s.t,cx,46,C.ink,"center",BIG);
 r.innerText=steps.slice(0,si+1).map((q,i)=>`${i+1}. ${q.t}`).join("\n")+(si===steps.length-1?`\n✓ Check: ${eq.a}(${eq.x}) + ${eq.b} = ${eq.a*eq.x+eq.b}, ${eq.c}(${eq.x}) + ${eq.d} = ${eq.c*eq.x+eq.d}`:"");};gen();}};

/* Simultaneous equations as intersecting lines */
A.simul={title:"Simultaneous equations: where two lines meet",help:"The solution is the point that lies on both lines. Parallel lines never meet, so there's no solution.",
init(el){const o=canvas(el,320);const v=controls(el,[{id:"m1",label:"Line 1 gradient",min:-4,max:4,step:.5,value:2},{id:"c1",label:"Line 1 intercept",min:-6,max:6,step:.5,value:-1},{id:"m2",label:"Line 2 gradient",min:-4,max:4,step:.5,value:-1},{id:"c2",label:"Line 2 intercept",min:-6,max:6,step:.5,value:5}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const {m1,c1,m2,c2}=v;const P=plot(o,-8,8,-8,8);P.axes();P.fn(x=>m1*x+c1,C.coral);P.fn(x=>m2*x+c2,C.blue);
 if(m1===m2){r.innerText=c1===c2?"Same line: infinitely many solutions.":"Parallel lines (same gradient): no solution.";return;}
 const x=(c2-c1)/(m1-m2),y=m1*x+c1;P.dot(x,y,C.g,7,`(${r2(x)}, ${r2(y)})`);
 r.innerText=`y = ${m1}x ${c1<0?"−":"+"} ${Math.abs(c1)}  and  y = ${m2}x ${c2<0?"−":"+"} ${Math.abs(c2)}\nSet equal: ${m1}x ${c1<0?"−":"+"} ${Math.abs(c1)} = ${m2}x ${c2<0?"−":"+"} ${Math.abs(c2)} → x = ${r2(x)}, y = ${r2(y)}`;};o.redraw();}};

/* Sequences and differences */
A.sequence={title:"Sequences, differences & the nth term",help:"Bars show the terms. The rows of differences tell you the type: constant first differences = linear; constant second differences = quadratic; constant ratio = geometric.",
init(el){const o=canvas(el,280);const v=controls(el,[{id:"t",label:"Type",options:[["lin","Linear"],["quad","Quadratic"],["geo","Geometric"]],value:"lin"},{id:"a",label:"First term",min:-10,max:10,step:1,value:3},{id:"d",label:"Difference / ratio",min:-5,max:5,step:.5,value:4},{id:"q",label:"n² coefficient (quadratic)",min:-2,max:3,step:.5,value:1}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const {t,a,d,q}=v;const f=n=>t==="lin"?a+(n-1)*d:t==="geo"?a*Math.pow(d,n-1):q*n*n+d*n+(a-q-d);const ts=[1,2,3,4,5,6,7].map(f);
 const mx=Math.max(1,...ts.map(Math.abs));const P=plot(o,0.3,7.7,Math.min(0,...ts)*1.1,Math.max(0,...ts)*1.15||1,46);P.axes("n","term",[1,KIT.nice(P.ymax-P.ymin)]);const ctx=o.ctx;const w=(P.X(1)-P.X(0))*0.55;
 ts.forEach((y,i)=>{ctx.fillStyle=C.coral;const y0=P.Y(0),y1=P.Y(y);ctx.fillRect(P.X(i+1)-w/2,Math.min(y0,y1),w,Math.abs(y1-y0));text(ctx,String(r3(y)),P.X(i+1),y>=0?y1-6:y1+16,C.ink,"center","600 12px Inter");});
 const d1=ts.slice(1).map((x,i)=>r3(x-ts[i])),d2=d1.slice(1).map((x,i)=>r3(x-d1[i]));
 const sg=x=>x<0?`− ${Math.abs(x)}`:`+ ${x}`;let nth;
 if(t==="lin")nth=`${d}n ${sg(a-d)}`;else if(t==="geo")nth=`${a} × ${d}^(n−1)`;else nth=`${q}n² ${sg(d)}n ${sg(r3(a-q-d))}`;
 r.innerText=`Terms: ${ts.map(r3).join(", ")}\n1st differences: ${d1.join(", ")}${t!=="lin"?`\n2nd differences: ${d2.join(", ")}`:""}${t==="geo"?`   ratio: ${d}`:""}\nnth term = ${nth}`;};o.redraw();}};

/* Function machines */
const FN={"x+3":[x=>x+3,"x + 3",y=>y-3,"x − 3"],"2x":[x=>2*x,"2x",y=>y/2,"x/2"],"x²":[x=>x*x,"x²",y=>Math.sqrt(y),"√x"],"3x−1":[x=>3*x-1,"3x − 1",y=>(y+1)/3,"(x + 1)/3"],"x/2":[x=>x/2,"x/2",y=>2*y,"2x"],"5−x":[x=>5-x,"5 − x",y=>5-y,"5 − x"]};
A.funcmachine={title:"Function machines: composite & inverse",help:"An input goes through f then g for gf(x). The inverse machine runs everything backwards.",
init(el){const o=canvas(el,230);const opts=Object.keys(FN).map(k=>[k,FN[k][1]]);const v=controls(el,[{id:"f",label:"f(x)",options:opts,value:"3x−1"},{id:"g",label:"g(x)",options:opts,value:"x²"},{id:"x",label:"Input x",min:-5,max:5,step:1,value:2},{id:"mode",label:"Show",options:[["gf","gf(x): f first, then g"],["fg","fg(x): g first, then f"],["inv","f⁻¹(x): inverse of f"]],value:"gf"}],()=>{t=0;});const r=readout(el);let t=0;
o.redraw=()=>{clear(o);const ctx=o.ctx;const F=FN[v.f],G=FN[v.g];let stages;
 if(v.mode==="gf")stages=[["f",F[0],F[1]],["g",G[0],G[1]]];else if(v.mode==="fg")stages=[["g",G[0],G[1]],["f",F[0],F[1]]];else stages=[["f⁻¹",F[2],F[3]]];
 const n=stages.length,cy=o.H/2,gap=(o.W-80)/(n+1);const vals=[v.x];stages.forEach(s=>vals.push(s[1](vals[vals.length-1])));
 stages.forEach((s,i)=>{const x=40+gap*(i+1);ctx.fillStyle=C.g;ctx.fillRect(x-55,cy-40,110,80);text(ctx,s[0],x,cy-12,"#cfe5dc","center",B);text(ctx,s[2],x,cy+16,"#fff","center",BIG);});
 const pos=Math.min(t,n+0.999);const seg=Math.floor(pos),fr=pos-seg;const xs=[40,...stages.map((_,i)=>40+gap*(i+1)),o.W-40];
 const bx=xs[seg]+(xs[seg+1]-xs[seg])*fr;line(ctx,30,cy+60,o.W-30,cy+60,C.grid,3);
 dot(ctx,bx,cy+60,C.coral,16);text(ctx,String(r3(vals[seg])),bx,cy+65,"#fff","center","700 12px Inter");
 vals.forEach((val,i)=>text(ctx,String(r3(val)),i===0?40:i===vals.length-1?o.W-40:40+gap*i+70,cy-55,C.muted,"center"));
 const name=v.mode==="gf"?`gf(${v.x}) = g(f(${v.x}))`:v.mode==="fg"?`fg(${v.x}) = f(g(${v.x}))`:`f⁻¹(${v.x})`;
 r.innerText=`${name} = ${r3(vals[vals.length-1])}\n${v.mode==="inv"?`f(x) = ${F[1]} → f⁻¹(x) = ${F[3]}. Check: f(${r3(vals[1])}) = ${r3(F[0](vals[1]))}`:`Work from the inside out: the function next to x acts first.`}`;};
loop(o,dt=>{t+=dt*0.8;if(t>3.5)t=0;o.redraw();});}};

/* Graph shapes */
A.graphtypes={title:"Recognise graph shapes",help:"Pick a graph type and change k. Notice the shape's key features: where it crosses the axes, asymptotes and symmetry.",
init(el){const o=canvas(el,320);const v=controls(el,[{id:"t",label:"Type",options:[["lin","Linear y = kx + 1"],["quad","Quadratic y = kx² − 2"],["cub","Cubic y = kx³ − 3x"],["rec","Reciprocal y = k/x"],["exp","Exponential y = kˣ"],["circ","Circle x² + y² = k²"]],value:"cub"},{id:"k",label:"k",min:-3,max:3,step:.1,value:1}],()=>o.redraw());const r=readout(el);
const info={lin:"Straight line: constant gradient k.",quad:"Parabola: U-shape if k > 0, ∩-shape if k < 0. Symmetric about the y-axis here.",cub:"S-shape: positive k rises left to right, negative k falls.",rec:"Two separate curves; never touch the axes (asymptotes x = 0 and y = 0).",exp:"Passes through (0, 1); grows quickly if k > 1, decays if 0 < k < 1; always positive. k must be positive.",circ:"Circle centre (0, 0), radius |k|."};
o.redraw=()=>{clear(o);const k=v.k;const P=plot(o,-6,6,-6,6);P.axes();const t=v.t;
 if(t==="circ"){const ctx=o.ctx;ctx.strokeStyle=C.coral;ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(P.X(0),P.Y(0),Math.abs(P.X(Math.abs(k))-P.X(0)),0,7);ctx.stroke();}
 else if(t==="rec"){P.fn(x=>k/x,C.coral,2.5,-6,-0.02);P.fn(x=>k/x,C.coral,2.5,0.02,6);}
 else if(t==="exp"){if(k>0)P.fn(x=>Math.pow(k,x));}
 else P.fn({lin:x=>k*x+1,quad:x=>k*x*x-2,cub:x=>k*x*x*x-3*x}[t]);
 r.innerText=(t==="exp"&&k<=0?"k must be positive for an exponential. ":"")+info[t];};o.redraw();}};

/* Graph transformations (GCSE + A-level) */
const BASE={sq:[x=>x*x,"x²"],cub:[x=>x*x*x,"x³"],sin:[x=>Math.sin(x),"sin x"],abs:[x=>Math.abs(x),"|x|"],rec:[x=>1/x,"1/x"],exp:[x=>Math.exp(x),"eˣ"]};
A.transform={title:"Graph transformations: y = a·f(b(x + c)) + d",help:"Changes outside the bracket act vertically (as you'd expect). Changes inside act horizontally and 'backwards'. The pale curve is the original f(x).",
init(el){const o=canvas(el,330);const v=controls(el,[{id:"f",label:"f(x)",options:Object.keys(BASE).map(k=>[k,BASE[k][1]]),value:"sq"},{id:"a",label:"a (vertical stretch)",min:-3,max:3,step:.25,value:1},{id:"b",label:"b (horizontal stretch 1/b)",min:-3,max:3,step:.25,value:1},{id:"c",label:"c (shift left)",min:-4,max:4,step:.5,value:0},{id:"d",label:"d (shift up)",min:-4,max:4,step:.5,value:0},{id:"x",label:"Extra",options:[["none","—"],["mod","|f(x)| (modulus)"],["modx","f(|x|)"],["inv","inverse f⁻¹ (reflect in y = x)"]],value:"none"}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const [f,name]=BASE[v.f];const {a,b,c,d}=v;const P=plot(o,-6,6,-6,6);P.axes();
 const g=x=>a*f(b*(x+c))+d;P.fn(f,C.g3,2);let h=g;
 if(v.x==="mod")h=x=>Math.abs(g(x));if(v.x==="modx")h=x=>g(Math.abs(x));
 if(v.x==="inv"){P.fn(x=>x,C.muted,1);const ctx=o.ctx;ctx.strokeStyle=C.purple;ctx.lineWidth=2.5;ctx.beginPath();let pen=false;for(let i=0;i<=600;i++){const x=-6+12*i/600,y=g(x);if(!isFinite(y)||Math.abs(y)>6){pen=false;continue;}pen?ctx.lineTo(P.X(y),P.Y(x)):ctx.moveTo(P.X(y),P.Y(x));pen=true;}ctx.stroke();}
 P.fn(h);
 const parts=[];if(c)parts.push(`translate ${c>0?"left":"right"} ${Math.abs(c)}`);if(b!==1&&b)parts.push(`stretch horizontally by factor 1/${b}${b<0?" (includes reflection in the y-axis)":""}`);if(a!==1)parts.push(`stretch vertically by factor ${a}${a<0?" (includes reflection in the x-axis)":""}`);if(d)parts.push(`translate ${d>0?"up":"down"} ${Math.abs(d)}`);
 r.innerText=`y = ${a}·f(${b}(x ${c<0?"−":"+"} ${Math.abs(c)})) ${d<0?"−":"+"} ${Math.abs(d)} with f(x) = ${name}\n${parts.length?parts.join(", then "):"No change: identical to f(x)."}${v.x==="inv"?"\nPurple: the inverse is the reflection in y = x (only a function where the original is one-to-one).":""}`;};o.redraw();}};

/* Rearranging formulae step by step */
const RE=[{n:"v = u + at  →  t",s:["v = u + at","v − u = at          (subtract u)","(v − u)/a = t       (divide by a)","t = (v − u)/a"]},
{n:"A = πr²  →  r",s:["A = πr²","A/π = r²           (divide by π)","√(A/π) = r         (square root)","r = √(A/π)"]},
{n:"P = 2(l + w)  →  w",s:["P = 2(l + w)","P/2 = l + w        (divide by 2)","P/2 − l = w        (subtract l)","w = P/2 − l"]},
{n:"y = (x + 3)/4  →  x",s:["y = (x + 3)/4","4y = x + 3         (multiply by 4)","4y − 3 = x         (subtract 3)","x = 4y − 3"]},
{n:"ax + 3 = bx − 5  →  x (twice)",s:["ax + 3 = bx − 5","ax − bx + 3 = −5   (subtract bx)","ax − bx = −8       (subtract 3)","x(a − b) = −8      (factorise x out)","x = −8/(a − b) = 8/(b − a)"]},
{n:"T = 2π√(l/g)  →  l",s:["T = 2π√(l/g)","T/(2π) = √(l/g)    (divide by 2π)","T²/(4π²) = l/g     (square both sides)","gT²/(4π²) = l      (multiply by g)","l = gT²/(4π²)"]}];
A.rearrange={title:"Changing the subject, step by step",help:"Undo the operations in reverse order. If the subject appears twice, collect those terms and factorise.",
init(el){const o=canvas(el,270);const v=controls(el,[{id:"f",label:"Formula",options:RE.map((x,i)=>[String(i),x.n]),value:"0"}],()=>{k=0;o.redraw();});const r=readout(el);let k=0;
buttons(el,[["Next step ▶",()=>{k=Math.min(k+1,RE[+v.f].s.length-1);o.redraw();},"coral"],["↺ Restart",()=>{k=0;o.redraw();}]]);
o.redraw=()=>{clear(o);const ctx=o.ctx;const S=RE[+v.f].s;S.slice(0,k+1).forEach((s,i)=>{const y=40+i*42;ctx.fillStyle=i===k?"#ffe4de":"transparent";if(i===k)ctx.fillRect(20,y-26,o.W-40,38);text(ctx,s,36,y,i===S.length-1&&k===i?C.coralD:C.ink,"left","600 19px 'JetBrains Mono', monospace");});
 r.innerText=k===S.length-1?"Done: the new subject is on its own.":`Step ${k} of ${S.length-1}`;};o.redraw();}};

/* Dot-pattern proofs */
A.dotproof={title:"Algebraic proof with dot patterns",help:"Even numbers make two equal rows (2n). Odd numbers have one dot left over (2n + 1). Slide n to see the pattern holds for every case.",
init(el){const o=canvas(el,270);const v=controls(el,[{id:"p",label:"Statement",options:[["oo","odd + odd is even"],["sq","square numbers are sums of odd numbers"],["c3","sum of 3 consecutive integers is a multiple of 3"],["eo","even × odd is even"]],value:"oo"},{id:"n",label:"n",min:1,max:8,step:1,value:3}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const ctx=o.ctx;const n=v.n,s=18,x0=30;
 if(v.p==="oo"){const m=n+1;for(let i=0;i<n;i++){dot(ctx,x0+i*s,60,C.coral,7);dot(ctx,x0+i*s,60+s,C.coral,7);}dot(ctx,x0+n*s,60,C.coralD,7);
  for(let i=0;i<m;i++){dot(ctx,x0+(n+1)*s+20+i*s,60,C.blue,7);dot(ctx,x0+(n+1)*s+20+i*s,60+s,C.blue,7);}dot(ctx,x0+(n+1)*s+20+m*s,60+s,C.purple,7);
  text(ctx,"The two leftover dots pair up, so there's no odd one out.",x0,150,C.muted);
  r.innerText=`(2n + 1) + (2m + 1) = 2n + 2m + 2 = 2(n + m + 1), which is a multiple of 2, so even.\nHere: ${2*n+1} + ${2*m+1} = ${2*n+2*m+2}`;}
 else if(v.p==="sq"){const cols=[C.coral,C.blue,C.g2,C.purple,C.coralD,C.g,C.blue,C.coral];for(let i=0;i<n;i++)for(let j=0;j<n;j++){const k=Math.max(i,j);dot(ctx,x0+i*s,30+j*s,cols[k%cols.length],7);}
  r.innerText=`Each L-shape adds the next odd number: ${[...Array(n)].map((_,i)=>2*i+1).join(" + ")} = ${n*n} = ${n}²\nProof: n² − (n − 1)² = 2n − 1, the nth odd number.`;}
 else if(v.p==="c3"){[n,n+1,n+2].forEach((c,k)=>{for(let i=0;i<c;i++)dot(ctx,x0+i*s,50+k*s*1.4,i<n?C.g2:C.coral,7);});text(ctx,"Green: three columns of n. Red: the extra 0 + 1 + 2 = 3.",x0,170,C.muted);
  r.innerText=`n + (n + 1) + (n + 2) = 3n + 3 = 3(n + 1), a multiple of 3.\nHere: ${n} + ${n+1} + ${n+2} = ${3*n+3} = 3 × ${n+1}`;}
 else{const a=2*n,b=3;for(let j=0;j<b;j++)for(let i=0;i<a;i++)dot(ctx,x0+i*s,40+j*s,i<n?C.coral:C.blue,7);text(ctx,"Split down the middle: two equal halves.",x0,130,C.muted);
  r.innerText=`2n × (2m + 1) = 2[n(2m + 1)], a multiple of 2, so even.\nHere: ${a} × ${b} = ${a*b}`;}};o.redraw();}};

/* Ratio bar model */
A.ratiobar={title:"Sharing in a ratio (bar model)",help:"Add up the parts, find the value of one part, then multiply.",
init(el){const o=canvas(el,220);const v=controls(el,[{id:"a",label:"Part A",min:1,max:9,step:1,value:2},{id:"b",label:"Part B",min:1,max:9,step:1,value:3},{id:"c",label:"Part C (0 = none)",min:0,max:9,step:1,value:4},{id:"T",label:"Total to share £",min:10,max:900,step:10,value:450}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const ctx=o.ctx;const parts=[v.a,v.b,v.c].filter(x=>x>0);const tot=parts.reduce((x,y)=>x+y,0);const one=v.T/tot;const w=(o.W-120)/tot;const cols=[C.coral,C.blue,C.g2];
 parts.forEach((p,i)=>{const y=30+i*55;text(ctx,"ABC"[i],20,y+28,cols[i],"left",BIG);for(let k=0;k<p;k++){ctx.fillStyle=cols[i];ctx.globalAlpha=.85;ctx.fillRect(50+k*w,y,w-3,40);ctx.globalAlpha=1;text(ctx,"£"+r2(one),50+k*w+w/2,y+25,"#fff","center",w>50?B:"600 10px Inter");}text(ctx,"= £"+r2(one*p),55+p*w,y+26,C.ink,"left",B);});
 r.innerText=`${parts.join(" : ")} → ${tot} parts in total. One part = £${v.T} ÷ ${tot} = £${r2(one)}\nShares: ${parts.map((p,i)=>`${"ABC"[i]} = ${p} × £${r2(one)} = £${r2(p*one)}`).join(", ")}`;};o.redraw();}};

/* Direct and inverse proportion */
A.proportion={title:"Direct & inverse proportion",help:"Pick the relationship and change k. The table shows what happens when x doubles.",
init(el){const o=canvas(el,300);const v=controls(el,[{id:"t",label:"Relationship",options:[["d","y ∝ x"],["d2","y ∝ x²"],["d3","y ∝ x³"],["r","y ∝ √x"],["i","y ∝ 1/x"],["i2","y ∝ 1/x²"]],value:"d"},{id:"k",label:"k",min:0.5,max:10,step:0.5,value:3}],()=>o.redraw());const r=readout(el);
const F={d:[(k,x)=>k*x,"kx"],d2:[(k,x)=>k*x*x,"kx²"],d3:[(k,x)=>k*x**3,"kx³"],r:[(k,x)=>k*Math.sqrt(x),"k√x"],i:[(k,x)=>k/x,"k/x"],i2:[(k,x)=>k/(x*x),"k/x²"]};
o.redraw=()=>{clear(o);const [f,form]=F[v.t];const k=v.k;const top=Math.max(f(k,5),f(k,0.5),10);const P=plot(o,0,5.5,0,Math.min(top,60)*1.05);P.axes();P.fn(x=>f(k,x),C.coral,2.5,0.05,5.5);[1,2,4].forEach(x=>P.dot(x,f(k,x),C.g,4));
 const ratio=r3(f(k,2)/f(k,1));r.innerText=`y = ${form} = ${k}${form.slice(1)}\nx: 1, 2, 4 → y: ${[1,2,4].map(x=>r3(f(k,x))).join(", ")}. Doubling x multiplies y by ${ratio}.`;};o.redraw();}};

/* Speed, distance, time */
A.speedtime={title:"Speed = distance ÷ time",help:"The car moves at a steady speed. Its distance–time graph is a straight line whose gradient is the speed.",
init(el){const o=canvas(el,300);const v=controls(el,[{id:"s",label:"Speed",min:5,max:30,step:1,value:15,unit:" m/s"},{id:"T",label:"Time",min:2,max:10,step:1,value:8,unit:" s"}],()=>{t=0;});const r=readout(el);let t=0;
o.redraw=()=>{clear(o);const ctx=o.ctx;const {s,T}=v;const tt=Math.min(t,T),d=s*tt,D=s*T;
 line(ctx,20,60,o.W-20,60,C.g3,3);const X=x=>20+(o.W-60)*x/300;ctx.fillStyle=C.coral;ctx.fillRect(X(d),36,34,18);dot(ctx,X(d)+8,56,C.g,5);dot(ctx,X(d)+26,56,C.g,5);
 for(let m=0;m<=300;m+=50)text(ctx,m+"m",X(m),80,C.muted,"center","11px Inter");
 const sub={ctx,W:o.W,H:o.H-90};ctx.save();ctx.translate(0,90);const P=plot(sub,0,10,0,300,40);P.axes("t / s","d / m",[1,50]);ctx.strokeStyle=C.coral;ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(P.X(0),P.Y(0));ctx.lineTo(P.X(tt),P.Y(d));ctx.stroke();P.dot(tt,d,C.g,5);ctx.restore();
 r.innerText=`t = ${tt.toFixed(1)} s, distance = ${s} × ${tt.toFixed(1)} = ${r2(d)} m\nTotal: ${D} m in ${T} s → speed = ${D} ÷ ${T} = ${s} m/s = ${r3(s*3.6)} km/h (gradient of the graph)`;};
loop(o,dt=>{t+=dt;if(t>v.T+1.5)t=0;o.redraw();});}};

/* Velocity–time graph: gradient & area */
A.vtgraph={title:"Velocity–time graphs: gradient & area",help:"Gradient = acceleration. Area under the graph = distance travelled. Build a journey from three stages.",
init(el){const o=canvas(el,300);const v=controls(el,[{id:"u",label:"Start velocity",min:0,max:20,step:1,value:0,unit:" m/s"},{id:"v1",label:"Velocity after stage 1",min:0,max:30,step:1,value:20,unit:" m/s"},{id:"t1",label:"Stage 1 time",min:1,max:20,step:1,value:8,unit:" s"},{id:"t2",label:"Stage 2 (steady) time",min:0,max:20,step:1,value:10,unit:" s"},{id:"t3",label:"Stage 3 (to rest) time",min:1,max:20,step:1,value:5,unit:" s"}],()=>o.redraw());const r=readout(el);
o.redraw=()=>{clear(o);const {u,v1,t1,t2,t3}=v;const T=t1+t2+t3;const P=plot(o,0,Math.max(T,10)*1.05,0,32,42);const ctx=o.ctx;
 const pts=[[0,u],[t1,v1],[t1+t2,v1],[T,0]];const cols=["rgba(255,111,89,.3)","rgba(47,111,214,.25)","rgba(124,58,237,.25)"];
 for(let i=0;i<3;i++){poly(ctx,[[P.X(pts[i][0]),P.Y(0)],[P.X(pts[i][0]),P.Y(pts[i][1])],[P.X(pts[i+1][0]),P.Y(pts[i+1][1])],[P.X(pts[i+1][0]),P.Y(0)]],cols[i]);}
 P.axes("t / s","v / m/s",[KIT.nice(T),5]);ctx.strokeStyle=C.g;ctx.lineWidth=3;ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(P.X(p[0]),P.Y(p[1])):ctx.moveTo(P.X(p[0]),P.Y(p[1])));ctx.stroke();
 const a1=(v1-u)/t1,a3=-v1/t3,s1=(u+v1)/2*t1,s2=v1*t2,s3=v1*t3/2;
 r.innerText=`Stage 1: a = (${v1} − ${u})/${t1} = ${r3(a1)} m/s², distance ${r3(s1)} m (red)\nStage 2: a = 0, distance ${s2} m (blue)   Stage 3: a = ${r3(a3)} m/s², distance ${r3(s3)} m (purple)\nTotal distance = ${r3(s1+s2+s3)} m   Average speed = ${r3((s1+s2+s3)/T)} m/s`;};o.redraw();}};
})();
