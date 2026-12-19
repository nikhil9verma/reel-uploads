// ---------- reel 54: why Delhi's AQI read 370 on the govt site and 955 on an app (beta attenuation vs laser sensors, worst sub-index, 24 h vs 1 h, 500 cap, CPCB 1000 ug/m3 exclusion) ----------
const K={smog:'#9CA3AF',haze:'#D6D3D1',purple:'#7E22CE',maroon:'#7F1D1D',ok:'#22C55E',cyan:'#22D3EE',laser:'#FF2D2D'};
const aw=(w,li,last=0)=>{let r=null;for(const x of WORDS)if(x[3]===li&&norm(x[0])===norm(w)){r=x[1];if(!last)return r;}if(r!==null)return r;console.error('anchor missing',w,li);return LS(li);};
function smogBg(t){const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#A8A29E');g.addColorStop(1,'#78716C');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  ctx.fillStyle='rgba(68,64,60,.55)';[[0,140,420],[150,110,520],[270,160,380],[440,120,600],[570,150,460],[730,110,540],[850,230,420]].forEach(([x,w,h])=>ctx.fillRect(x,1500-h,w,h));
  for(let i=0;i<5;i++){ctx.fillStyle='rgba(214,211,209,.18)';ctx.beginPath();ctx.ellipse(((t*30+i*260)%1400)-160,700+i*170,380,90,0,0,7);ctx.fill();}}
function numCard(x,y,who,num,col,p=1){scaled(x,y,p,()=>{ctx.fillStyle='#fff';rr(-200,-110,400,220,26);ctx.fill();ctx.fillStyle=col;rr(-200,-110,400,64,26);ctx.fill();ctx.fillRect(-200,-70,400,24);
  ctx.fillStyle='#fff';ctx.font='40px Anton';ctx.textAlign='center';ctx.fillText(who,0,-62);bigText(0,70,num,110,col,{stroke:'#fff'});});}
function ruler(x,y,w,ticks,lab,col){ctx.fillStyle=col;rr(x,y,w,90,12);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=4;ctx.fillStyle='#111';ctx.font='26px Montserrat';ctx.textAlign='center';
  ticks.forEach((v,i)=>{const tx=x+20+i*(w-40)/(ticks.length-1);ctx.beginPath();ctx.moveTo(tx,y);ctx.lineTo(tx,y+30);ctx.stroke();ctx.fillText(v,tx,y+66);});ctx.font='34px Anton';ctx.fillText(lab,x+w/2,y-20);}
function gauge(x,y,r,val,max,t){ctx.save();ctx.translate(x,y);const segs=[['#22C55E',50],['#A3E635',100],['#FACC15',200],['#F97316',300],['#EF4444',400],[K.maroon,500]];let prev=0;
  segs.forEach(([c,v])=>{ctx.strokeStyle=c;ctx.lineWidth=r*.22;ctx.beginPath();ctx.arc(0,0,r,Math.PI+prev/max*Math.PI,Math.PI+v/max*Math.PI);ctx.stroke();prev=v;});
  if(max>500){ctx.strokeStyle=K.purple;ctx.lineWidth=r*.22;ctx.beginPath();ctx.arc(0,0,r,Math.PI+500/max*Math.PI,2*Math.PI);ctx.stroke();}
  const a=Math.PI+Math.min(val,max)/max*Math.PI;ctx.strokeStyle='#111';ctx.lineWidth=12;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(a)*r*.85,Math.sin(a)*r*.85);ctx.stroke();ctx.fillStyle='#111';ctx.beginPath();ctx.arc(0,0,22,0,7);ctx.fill();ctx.restore();}
function buildScenes(){A={};
  A.nov0=aw('november',0);A.sev0=aw('seventy',0);A.app0=aw('app',0);A.f55=aw('five',0,1);A.city0=aw('city',0);
  A.lying1=aw('lying',1);A.neither1=aw('neither',1);A.rulers1=aw('rulers',1);
  A.st2=aw('stations',2);A.tape2=aw('tape',2);A.beta2=aw('beta',2);A.fewer2=aw('fewer',2);
  A.cheap3=aw('cheap',3);A.laser3=aw('laser',3);A.sp3=aw('sparkles',3);
  A.pol4=aw('pollutant',4);A.worst4=aw('worst',4);A.aqi4=aw('aqi',4);
  A.h24=aw('four',5);A.hour5=aw('hour',5);A.spike5=aw('spikes',5);
  A.twist=aw('twist',6);A.five6=aw('hundred',6);A.sev6=aw('severe',6);
  A.apps7=aw('apps',7);A.count7=aw('counting',7);A.nine7=aw('nine',7);
  A.board8=aw('board',8);A.drops8=aw('drops',8);A.limit8=aw('limit',8);A.rev8=aw('reviewing',8);
  A.sev9=aw('seventy',9);A.mask9=aw('mask',9);A.cat9=aw('category',9);
  buildFromLines([sHook,sRulers,sBeta,sLaser,sWorst,sAverage,sTwist,sApps,sBoard,sPayoff],[1,0,0,0,0,0,1,0,0,1]);}
function sHook(t,a,b){smogBg(t);photoHost(t,{x:820,y:800,sc:.8,poses:[[0,'point'],[A.city0,'shrug']],exprs:[[0,'surprised'],[A.city0,'suspicious']]});
  inAt(t,A.sev0-.4,p=>numCard(290,640,'GOVT SITE','370',C.red,p));
  inAt(t,A.f55-.5,p=>numCard(290,960,'AN APP','955',K.purple,p));
  inAt(t,A.city0-.1,p=>scaled(290,1210,p,()=>label(0,0,'SAME CITY, SAME DAY',{size:38,col:C.navy,fg:'#fff'})));
  headline(t,'DELHI, 9 NOV',.05,{y:280,size:110,col:C.navy});}
function sRulers(t,a,b){bgStudio('#F5F5F4','#D6D3D1');inAt(t,A.lying1-.1,p=>scaled(540,610,p,()=>bigText(0,0,'WHO IS LYING?',96,C.red,{stroke:'#fff'})));
  inAt(t,A.neither1-.1,p=>scaled(540,770,p,()=>label(0,0,'NEITHER',{size:70,col:C.ok,fg:'#fff'})));
  inAt(t,A.rulers1-.3,p=>{ctx.save();ctx.globalAlpha=p;ruler(120,950,840,['0','100','200','300','400','500'],'INDIA SCALE',C.gold);ruler(120,1170,840,['0','200','400','600','800','1000+'],'MANY APPS',K.cyan);ctx.restore();});
  headline(t,'TWO RULERS',a+.05,{y:300,col:C.navy,fg:'#fff',size:120});}
function sBeta(t,a,b){bgDark();ctx.fillStyle='#E5E7EB';ctx.beginPath();ctx.arc(200,900,90,0,7);ctx.fill();ctx.beginPath();ctx.arc(880,900,90,0,7);ctx.fill();ctx.fillStyle='#F8FAFC';ctx.fillRect(200,860,680,80);
  const d=clamp(prog(t,A.tape2-.2,1.2));for(let i=0;i<70*d;i++){ctx.fillStyle='rgba(87,83,78,.9)';ctx.beginPath();ctx.arc(470+rand(i*1.3)*140,868+rand(i*2.9)*64,6,0,7);ctx.fill();}
  ctx.strokeStyle='rgba(255,255,255,.3)';ctx.lineWidth=4;ctx.strokeRect(460,850,160,100);
  if(t>A.beta2-.2){const n=t>A.fewer2-.1?2:6;for(let k=0;k<6;k++){const ph=(t*1.5+k/6)%1;const y=560+ph*700;if(y>860&&k>=n)continue;ctx.fillStyle=K.cyan;ctx.beginPath();ctx.arc(500+k*16,y,9,0,7);ctx.fill();}}
  inAt(t,A.st2-.1,p=>scaled(540,560,p,()=>label(0,0,'GOVT STATION',{size:48,col:C.gold,fg:C.navy})));
  inAt(t,A.tape2-.1,p=>scaled(240,1060,p,()=>label(0,0,'DUST ON TAPE',{size:36,col:'#fff',fg:C.navy})));
  inAt(t,A.beta2-.1,p=>scaled(800,700,p,()=>label(0,0,'BETA RAYS',{size:40,col:K.cyan,fg:C.navy})));
  inAt(t,A.fewer2-.1,p=>scaled(540,1340,p,()=>label(0,0,'MORE DUST = FEWER GET THROUGH',{size:38,col:'#fff',fg:C.navy})));
  headline(t,'THE BIG MACHINE',a+.05,{y:300,col:C.gold,fg:C.navy,size:110});}
function sLaser(t,a,b){bgDark();ctx.fillStyle='#E2E8F0';rr(300,700,480,480,40);ctx.fill();ctx.fillStyle='#0F172A';rr(340,740,400,400,26);ctx.fill();
  if(t>A.laser3-.2){ctx.save();ctx.shadowColor=K.laser;ctx.shadowBlur=24;ctx.fillStyle=K.laser;ctx.fillRect(340,935,400,10);ctx.restore();}
  for(let i=0;i<14;i++){const x=360+((t*120+i*53)%360),y=780+rand(i*4.1)*320;const near=Math.abs(y-940)<40&&t>A.sp3-.2;ctx.fillStyle=near?'#FDE68A':'rgba(203,213,225,.7)';ctx.beginPath();ctx.arc(x,y,near?14:8,0,7);ctx.fill();
    if(near){ctx.strokeStyle='#FDE68A';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x-26,y);ctx.lineTo(x+26,y);ctx.moveTo(x,y-26);ctx.lineTo(x,y+26);ctx.stroke();}}
  inAt(t,A.cheap3-.1,p=>scaled(540,560,p,()=>label(0,0,'CHEAP SENSOR',{size:50,col:'#fff',fg:C.navy})));
  inAt(t,A.sp3-.1,p=>scaled(540,1290,p,()=>label(0,0,'COUNTS THE SPARKLES',{size:46,col:'#FDE68A',fg:C.navy})));
  note(540,1390,'Humidity can make these read high',{size:26,col:'rgba(255,255,255,.75)'});
  headline(t,'THE LASER WAY',a+.05,{y:300,col:K.laser,fg:'#fff',size:116});}
function sWorst(t,a,b){bgStudio('#FEF3C7','#FDE68A');const P=[['PM2.5',.9],['PM10',.7],['NO₂',.3],['O₃',.2],['CO',.25]];
  P.forEach(([n,v],i)=>{const x=160+i*190;const p=clamp(prog(t,A.pol4-.2+i*.12,.6));const hgt=600*v*p;const top=i===0&&t>A.worst4-.1;ctx.fillStyle=top?C.red:'#94A3B8';rr(x-60,1250-hgt,120,hgt,14);ctx.fill();
    ctx.fillStyle=C.navy;ctx.font='34px Anton';ctx.textAlign='center';ctx.fillText(n,x,1300);});
  inAt(t,A.worst4-.1,p=>scaled(160,560,p,()=>label(0,0,'WORST',{size:44,col:C.red,fg:'#fff'})));
  inAt(t,A.aqi4-.1,p=>scaled(540,1390,p,()=>label(0,0,'WORST SCORE = THE AQI',{size:46,col:C.navy,fg:'#fff'})));
  headline(t,'NOT AN AVERAGE',a+.05,{y:300,col:C.navy,fg:'#fff',size:110});}
function sAverage(t,a,b){bgDark();const pts=[];for(let i=0;i<=24;i++){let v=.35+.1*Math.sin(i*.8);if(i===21)v=.95;if(i===20||i===22)v=.6;pts.push([i/24,v]);}
  ctx.strokeStyle='rgba(255,255,255,.4)';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(120,1250);ctx.lineTo(960,1250);ctx.stroke();
  const p=clamp(prog(t,a,1.4));ctx.strokeStyle=C.orange;ctx.lineWidth=10;ctx.beginPath();pts.forEach(([u,v],i)=>{if(u>p)return;const x=120+u*840,y=1250-v*600;i?ctx.lineTo(x,y):ctx.moveTo(x,y);});ctx.stroke();
  inAt(t,A.h24-.1,p=>{ctx.strokeStyle=C.ok;ctx.lineWidth=8;ctx.setLineDash([22,14]);ctx.beginPath();ctx.moveTo(120,1250-.4*600);ctx.lineTo(120+840*p,1250-.4*600);ctx.stroke();ctx.setLineDash([]);scaled(330,1330,p,()=>label(0,0,'INDIA: 24-HR AVERAGE',{size:36,col:C.ok,fg:'#fff'}));});
  inAt(t,A.hour5-.1,p=>{ctx.fillStyle=K.purple;ctx.beginPath();ctx.arc(120+21/24*840,1250-.95*600,22*p,0,7);ctx.fill();scaled(760,560,p,()=>label(0,0,'APP: LAST HOUR',{size:40,col:K.purple,fg:'#fff'}));});
  inAt(t,A.spike5-.1,p=>scaled(760,1400,p,()=>label(0,0,'SPIKE LOOKS BIGGER',{size:34,col:C.orange,fg:C.navy})));
  headline(t,'DAY VS HOUR',a+.05,{y:300,col:C.orange,fg:C.navy,size:120});}
function sTwist(t,a,b){studio(t,{zoom:1.05,dim:.15});photoHost(t,{x:820,y:780,sc:1.0,enter:a,poses:[[a,'point'],[A.sev6-.3,'explain']],exprs:[[a,'suspicious'],[A.sev6,'serious']]});
  inAt(t,a+.2,p=>{ctx.save();ctx.globalAlpha=p;gauge(260,900,170,lerp(0,500,clamp(prog(t,A.five6-.6,.8))),500,t);ctx.restore();});
  inAt(t,A.five6-.1,p=>scaled(280,990,p,()=>label(0,0,'STOPS AT 500',{size:42,col:'#fff',fg:C.navy})));
  inAt(t,A.sev6-.1,p=>scaled(280,1100,p,()=>label(0,0,'ABOVE = "SEVERE"',{size:42,col:K.maroon,fg:'#fff'})));
  headline(t,'THE TWIST',a+.05,{y:280,col:C.red,fg:'#fff',size:110});}
function sApps(t,a,b){bgDark();gauge(540,1000,320,lerp(100,955,clamp(prog(t,A.count7-.3,1.6))),1000,t);
  counter(540,1180,100,955,t,A.count7-.3,1.6,v=>String(Math.round(v)),150,K.purple,{stroke:'#fff'});
  inAt(t,A.apps7-.1,p=>scaled(540,560,p,()=>label(0,0,'MANY APPS',{size:56,col:K.purple,fg:'#fff'})));
  inAt(t,A.nine7-.1,p=>scaled(540,1330,p,()=>label(0,0,'SAME SMOG, BIGGER NUMBER',{size:42,col:'#fff',fg:C.navy})));
  headline(t,'NO CEILING',a+.05,{y:300,col:K.purple,fg:'#fff',size:120});}
function sBoard(t,a,b){bgStudio('#F1F5F9','#CBD5E1');paper(540,900,600,620,-.03,7,null);
  inAt(t,A.board8-.1,p=>scaled(540,560,p,()=>label(0,0,'POLLUTION BOARD (CPCB)',{size:44,col:C.navy,fg:'#fff'})));
  inAt(t,A.limit8-.2,p=>scaled(540,840,p,()=>{label(0,0,'ABOVE 1,000 µg/m³',{size:44,col:C.red,fg:'#fff'});}));
  inAt(t,A.drops8-.1,p=>{scaled(540,960,p,()=>label(0,0,'LEFT OUT',{size:52,col:'#111',fg:'#fff'}));cross(760,960,40,p);});
  inAt(t,A.rev8-.1,p=>scaled(540,1170,p,()=>{ctx.rotate(-.12);ctx.strokeStyle=C.blue;ctx.lineWidth=10;rr(-230,-60,460,120,16);ctx.stroke();bigText(0,24,'UNDER REVIEW',64,C.blue,{stroke:'#fff'});}));
  note(540,1330,'CPCB statement, 10 Nov 2026 (Business Standard)',{size:26});
  headline(t,'THEY ADMITTED IT',a+.05,{y:300,col:C.red,fg:'#fff',size:104});}
function sPayoff(t,a,b){smogBg(t);photoHost(t,{x:820,y:800,sc:1.0,enter:a,poses:[[a,'explain'],[A.mask9-.3,'point']],exprs:[[a,'serious'],[A.cat9,'happy']]});
  inAt(t,a+.1,p=>{numCard(290,600,'GOVT','370',C.red,p*.8);});inAt(t,a+.3,p=>{numCard(290,840,'APP','955',K.purple,p*.8);});
  inAt(t,A.mask9-.1,p=>scaled(290,1040,p,()=>label(0,0,'BOTH: WEAR A MASK',{size:38,col:'#fff',fg:C.navy})));
  inAt(t,A.cat9-.1,p=>scaled(290,1140,p,()=>label(0,0,'READ THE CATEGORY',{size:38,col:C.gold,fg:C.navy})));
  headline(t,'SAME MESSAGE',a+.05,{y:280,col:C.navy,fg:'#fff',size:110});}
