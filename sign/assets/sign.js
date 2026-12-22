// Draws synthetic Egyptian shop signs for 4 eras, and measures a photo. Used by the site AND by the dataset generator.
const SIGN={
 eras:["خطاط","بلاستيك مضيء","بنر مطبوع","حروف مضيئة"], span:[[1970,2002],[1998,2012],[2009,2020],[2016,2026]],
 fonts:{ruqaa:'700 40px "Aref Ruqaa"',rakkas:'400 40px Rakkas',lalezar:'400 40px Lalezar',changa:'700 40px Changa',cairo:'800 40px Cairo'},
 loadFonts(){return Promise.all(Object.values(this.fonts).map(f=>document.fonts.load(f,"محل 012")))},
 rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}},
 draw(cv,era,name,phone,seed=1){
  const x=cv.getContext("2d"),W=cv.width,H=cv.height,r=this.rng(seed),pick=a=>a[Math.floor(r()*a.length)];
  x.save();x.clearRect(0,0,W,H);x.direction="rtl";x.textAlign="center";x.textBaseline="middle";x.lineJoin="round";
  const fit=(t,font,max,size)=>{x.font=font(size);const w=x.measureText(t).width;if(w>max)size*=max/w;x.font=font(size);return size};
  if(era===0){const c=pick([["#14513a","#f6e7b2","#b5261e"],["#173f73","#fff6dc","#d9a413"],["#7a1f1c","#ffe9a8","#1b1b1b"],["#efe3c0","#8d1d18","#1f4d3a"]]);
   x.fillStyle=c[0];x.fillRect(0,0,W,H);x.strokeStyle=c[1];x.lineWidth=H*.022;x.strokeRect(H*.06,H*.06,W-H*.12,H*.88);x.lineWidth=H*.008;x.strokeRect(H*.1,H*.1,W-H*.2,H*.8);
   const f=pick(["Aref Ruqaa","Rakkas"]);const s=fit(name,z=>`${f==="Rakkas"?400:700} ${z}px "${f}"`,W*.8,H*.46);x.fillStyle=c[2];x.fillText(name,W/2+s*.05,H*.42+s*.05);x.fillStyle=c[1];x.fillText(name,W/2,H*.42);
   fit(phone,z=>`400 ${z}px Rakkas`,W*.6,H*.15);x.fillText(phone,W/2,H*.8);
   for(let i=0;i<14;i++){x.fillStyle=`rgba(${90+r()*50},${50+r()*30},20,${r()*.16})`;x.beginPath();x.ellipse(r()*W,r()<.5?r()*H*.15:H-r()*H*.15,r()*W*.05,r()*H*.09,r()*3,0,7);x.fill()}}
  if(era===1){const c=pick([["#f7f5ea","#c91f1f","#1d3f9e"],["#ffd92b","#c91f1f","#123a8c"],["#f4f6f7","#0d6a3a","#c91f1f"],["#ffe65c","#1b2f86","#c91f1f"]]);
   const g=x.createRadialGradient(W/2,H/2,H*.1,W/2,H/2,W*.6);g.addColorStop(0,c[0]);g.addColorStop(1,"#d8d0b4");x.fillStyle=c[0];x.fillRect(0,0,W,H);x.globalAlpha=.6;x.fillStyle=g;x.fillRect(0,0,W,H);x.globalAlpha=1;
   x.fillStyle=c[2];x.fillRect(0,H*.72,W,H*.28);x.fillStyle="#fff";fit(phone,z=>`700 ${z}px Changa`,W*.7,H*.17);x.fillText(phone,W/2,H*.86);
   fit(name,z=>`700 ${z}px Changa`,W*.86,H*.44);x.fillStyle=c[1];x.fillText(name,W/2,H*.36);
   x.strokeStyle="rgba(0,0,0,.16)";x.lineWidth=W*.004;for(let i=1;i<3;i++){x.beginPath();x.moveTo(W*i/3,0);x.lineTo(W*i/3,H);x.stroke()}x.strokeStyle="#8b8f92";x.lineWidth=H*.05;x.strokeRect(0,0,W,H)}
  if(era===2){const h=r()*360,g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,`hsl(${h},85%,48%)`);g.addColorStop(.5,`hsl(${h+45},92%,58%)`);g.addColorStop(1,`hsl(${h+95},80%,42%)`);x.fillStyle=g;x.fillRect(0,0,W,H);
   x.globalAlpha=.2;x.fillStyle="#fff";for(let i=0;i<18;i++){x.beginPath();x.moveTo(W*.5,H*.4);const a=i/18*6.283;x.arc(W*.5,H*.4,W,a,a+.17);x.fill()}x.globalAlpha=1;
   for(const cx of[W*.09,W*.91]){for(let i=0;i<3;i++){const g2=x.createRadialGradient(cx,H*(.25+i*.22),1,cx,H*(.25+i*.22),H*.15);g2.addColorStop(0,"#fff");g2.addColorStop(1,`hsl(${r()*360},85%,45%)`);x.fillStyle=g2;x.beginPath();x.arc(cx+(r()-.5)*W*.05,H*(.25+i*.22),H*.12,0,7);x.fill()}}
   const s=fit(name,z=>`400 ${z}px Lalezar`,W*.7,H*.5);x.strokeStyle="#fff";x.lineWidth=s*.2;x.strokeText(name,W/2,H*.4);x.strokeStyle="#111";x.lineWidth=s*.08;x.strokeText(name,W/2,H*.4);const tg=x.createLinearGradient(0,H*.15,0,H*.65);tg.addColorStop(0,"#fff200");tg.addColorStop(1,"#ff3b1f");x.fillStyle=tg;x.fillText(name,W/2,H*.4);
   x.fillStyle="#111";x.fillRect(W*.18,H*.74,W*.64,H*.19);x.fillStyle="#ffef3e";fit(phone,z=>`700 ${z}px Changa`,W*.58,H*.15);x.fillText(phone,W/2,H*.84)}
  if(era===3){const wood=r()<.4;x.fillStyle=wood?"#5a3d28":pick(["#1b1d20","#22282b","#15191f"]);x.fillRect(0,0,W,H);const n=wood?16:28;for(let i=0;i<n;i++){x.fillStyle=wood?`rgba(${120+r()*40},${80+r()*20},45,.35)`:"rgba(255,255,255,.025)";x.fillRect(W*i/n,0,W/n*(wood?.86:.5),H)}
   const lit=pick(["#fff7e6","#ffffff","#ffd9a0"]);fit(name,z=>`800 ${z}px Cairo`,W*.66,H*.36);x.shadowColor=lit;x.shadowBlur=H*.12;x.fillStyle=lit;x.fillText(name,W/2,H*.42);x.fillText(name,W/2,H*.42);x.shadowBlur=0;x.globalAlpha=.8;fit(phone,z=>`400 ${z}px Cairo`,W*.4,H*.09);x.fillText(phone,W/2,H*.78);x.globalAlpha=1}
  x.restore()},
 // 24 simple measurements of a 96x48 copy of the picture
 measure(src){const W=96,H=48,c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d",{willReadFrequently:true});x.imageSmoothingQuality="high";x.drawImage(src,0,0,W,H);const d=x.getImageData(0,0,W,H).data,n=W*H,L=new Float32Array(n),hue=new Array(8).fill(0),seen=new Set();let sS=0,sS2=0,sL=0,sL2=0,dark=0,white=0,sat=0,warm=0,edgeL=0;
  for(let i=0;i<n;i++){const r=d[i*4]/255,g=d[i*4+1]/255,b=d[i*4+2]/255,M=Math.max(r,g,b),m=Math.min(r,g,b),D=M-m,s=M?D/M:0,l=.3*r+.59*g+.11*b;L[i]=l;sS+=s;sS2+=s*s;sL+=l;sL2+=l*l;if(l<.2)dark++;if(l>.8&&s<.2)white++;if(s>.6&&M>.4){sat++}if(r>b+.1)warm++;if(D>.15){let h=M===r?((g-b)/D+6)%6:M===g?(b-r)/D+2:(r-g)/D+4;hue[Math.min(7,Math.floor(h/6*8))]++}seen.add((r*5|0)*36+(g*5|0)*6+(b*5|0))}
  let flat=0,soft=0,hard=0,gx=0,gy=0;for(let j=0;j<H-1;j++)for(let i=0;i<W-1;i++){const k=j*W+i,a=Math.abs(L[k+1]-L[k]),b=Math.abs(L[k+W]-L[k]),g=a+b;gx+=a;gy+=b;if(g<.015)flat++;else if(g<.12)soft++;else hard++}
  const e=(W-1)*(H-1),mS=sS/n,mL=sL/n;return[mS,Math.sqrt(Math.max(0,sS2/n-mS*mS)),mL,Math.sqrt(Math.max(0,sL2/n-mL*mL)),dark/n,white/n,sat/n,warm/n,seen.size/216,flat/e,soft/e,hard/e,gx/e,gy/e,gx/(gy+1e-6),hue.filter(v=>v>n*.03).length/8,...hue.map(v=>v/n)].map(v=>+v.toFixed(5))},
 // phone number -> years it could have been written in
 phone(s){const d=AI.norm(s).replace(/\D/g,"");if(!d)return null;
  if(/^01\d{8}$/.test(d))return d[2]==="1"?{from:2007,to:2011,why:"رقم 10 خانات من شبكة 011، قبل تغيير أكتوبر 2011"}:{from:1998,to:2011,why:"رقم موبايل 10 خانات، قبل تغيير أكتوبر 2011"};
  if(/^015[012]\d{7}$/.test(d))return{from:2008,to:2011,or:[2017,2026],why:"بداية 015: يا قبل 2011 يا بعد شبكة WE في 2017"};
  if(/^015\d{8}$/.test(d))return{from:2017,to:2026,why:"شبكة WE بدأت 2017"};
  if(/^01[012]\d{8}$/.test(d))return{from:2011,to:2026,why:"رقم موبايل 11 خانة، من أكتوبر 2011"};
  return{from:1970,to:2026,why:"الرقم ده ما يحددش سنة"}},
 clues:{facebook:[2006,"فيسبوك"],whatsapp:[2009,"واتساب"],instagram:[2010,"إنستجرام"],tiktok:[2017,"تيك توك"],instapay:[2022,"إنستا باي"]},
 posterior(model,feat,phone,clues){const Y=[];for(let y=1980;y<=2026;y++)Y.push(y);let p=Y.map(y=>Math.exp(-(2026-y)/16));
  if(feat){const z=model.bias.map((b,c)=>b+feat.reduce((a,v,i)=>a+model.coef[c][i]*(v-model.mean[i])/model.std[i],0));const pr=AI.softmax(z,[0,1,2,3]);const e=[];pr.forEach(o=>e[o.c]=o.p);p=p.map((v,i)=>{let q=.02;this.span.forEach(([a,b],k)=>{if(Y[i]>=a&&Y[i]<=b)q+=e[k]*10/(b-Math.max(a,1980)+1)});return v*Math.pow(q,.6)})}
  if(phone)p=p.map((v,i)=>v*((Y[i]>=phone.from&&Y[i]<=phone.to)||(phone.or&&Y[i]>=phone.or[0])?1:.02));
  for(const c of clues)p=p.map((v,i)=>v*(Y[i]>=this.clues[c][0]?1:.02));
  const t=p.reduce((a,b)=>a+b);p=p.map(v=>v/t);const q=k=>{let s=0;for(let i=0;i<p.length;i++){s+=p[i];if(s>=k)return Y[i]}return 2026};return{Y,p,lo:q(.1),mid:q(.5),hi:q(.9)}}
};
