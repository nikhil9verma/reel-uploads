// ---------- reel 51: why phones die in the cold (Li-ion ions slow, internal resistance, voltage sag shutdown, ~50% at -18C, recovers warm) ----------
const K={ice:'#BAE6FD',iceD:'#0369A1',ion:'#FACC15',ghee:'#FDE68A',ok:'#22C55E',bad:'#EF4444'};
const aw=(w,li,last=0)=>{let r=null;for(const x of WORDS)if(x[3]===li&&norm(x[0])===norm(w)){r=x[1];if(!last)return r;}if(r!==null)return r;console.error('anchor missing',w,li);return LS(li);};
function snowBg(t){const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#DBEAFE');g.addColorStop(1,'#F8FAFC');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  ctx.fillStyle='#94A3B8';ctx.beginPath();ctx.moveTo(0,1300);ctx.lineTo(260,760);ctx.lineTo(480,1100);ctx.lineTo(720,640);ctx.lineTo(1080,1200);ctx.lineTo(1080,1920);ctx.lineTo(0,1920);ctx.fill();
  ctx.fillStyle='#fff';[[260,760,90],[720,640,120]].forEach(([x,y,s])=>{ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-s,y+s*1.3);ctx.lineTo(x+s,y+s*1.3);ctx.fill();});
  for(let i=0;i<40;i++){const x=(i*97+t*30*(1+i%3))%1080,y=(i*211+t*90*(1+i%2))%1920;ctx.fillStyle='rgba(255,255,255,.9)';ctx.beginPath();ctx.arc(x,y,4+i%4,0,7);ctx.fill();}}
function myPhone(x,y,s,{pct=null,dead=0,txt=null,col='#1E3A8A'}={}){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle='#0F172A';rr(-150,-300,300,600,44);ctx.fill();ctx.fillStyle=dead?'#000':col;rr(-136,-284,272,568,34);ctx.fill();
  if(!dead&&pct!==null){ctx.strokeStyle='#fff';ctx.lineWidth=8;rr(-80,-60,150,90,14);ctx.stroke();ctx.fillStyle='#fff';ctx.fillRect(74,-30,14,30);ctx.fillStyle=pct<=20?K.bad:K.ok;ctx.fillRect(-72,-52,134*pct/100,74);ctx.fillStyle='#fff';ctx.font='64px Anton';ctx.textAlign='center';ctx.fillText(pct+'%',0,130);}
  if(!dead&&txt){ctx.fillStyle='#fff';ctx.font='40px Montserrat';ctx.textAlign='center';ctx.fillText(txt,0,10);}ctx.restore();}
function cell(x,y,w,h,t,speed,cold){ctx.save();ctx.fillStyle='#334155';rr(x,y,w,h,30);ctx.fill();ctx.fillStyle=cold?'rgba(186,230,253,.9)':'rgba(254,240,138,.55)';rr(x+90,y+20,w-180,h-40,16);ctx.fill();
  ctx.fillStyle='#64748B';rr(x+20,y+20,60,h-40,10);ctx.fill();ctx.fillStyle='#A16207';rr(x+w-80,y+20,60,h-40,10);ctx.fill();
  ctx.fillStyle='#fff';ctx.font='44px Anton';ctx.textAlign='center';ctx.fillText('−',x+50,y+h/2+15);ctx.fillText('+',x+w-50,y+h/2+15);
  for(let i=0;i<14;i++){const ph=((t*speed+i*.137)%1);const ix=x+100+ph*(w-200),iy=y+40+((i*53)%(h-80));ctx.fillStyle=K.ion;ctx.beginPath();ctx.arc(ix,iy,13,0,7);ctx.fill();ctx.strokeStyle='#A16207';ctx.lineWidth=3;ctx.stroke();}
  ctx.restore();}
function meter(x,y,r,v,lbl){ctx.save();ctx.translate(x,y);ctx.strokeStyle='#E2E8F0';ctx.lineWidth=26;ctx.beginPath();ctx.arc(0,0,r,Math.PI,2*Math.PI);ctx.stroke();ctx.strokeStyle=K.bad;ctx.beginPath();ctx.arc(0,0,r,Math.PI,Math.PI*1.25);ctx.stroke();
  const an=Math.PI+v*Math.PI;ctx.strokeStyle='#0F172A';ctx.lineWidth=10;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(an)*r*.9,Math.sin(an)*r*.9);ctx.stroke();ctx.fillStyle='#0F172A';ctx.beginPath();ctx.arc(0,0,18,0,7);ctx.fill();
  ctx.font='42px Anton';ctx.textAlign='center';ctx.fillText(lbl,0,70);ctx.restore();}
function buildScenes(){A={};
  A.snow0=aw('snow',0);A.thirty0=aw('thirty',0);A.camera0=aw('camera',0);A.dies0=aw('dies',0);
  A.lying1=aw('lying',1);A.not1=aw('exactly',1);
  A.ions2=aw('ions',2);A.liquid2=aw('liquid',2);
  A.cold3=aw('cold',3);A.ghee3=aw('ghee',3);A.slow3=aw('slow',3);
  A.burst4=aw('burst',4);A.drops4=aw('drops',4);
  A.empty5=aw('empty',5);A.shuts5=aw('shuts',5);A.protect5=aw('protect',5);
  A.full6=aw('full',6);A.half6=aw('half',6);A.minus6=aw('minus',6);
  A.twist=aw('twist',7);A.gone7=aw('gone',7);A.warm7=aw('warm',7);A.back7=aw('back',7);
  A.zero8=aw('zero',8);A.pocket8=aw('pocket',8);A.charge8=aw('charge',8);
  A.lie9=aw('lie',9);A.cold9=aw('cold',9);
  buildFromLines([sHook,sLying,sIons,sCold,sBurst,sShut,sNumbers,sTwist,sTips,sPayoff],[1,0,0,0,0,0,1,0,0,1]);}
function sHook(t,a,b){snowBg(t);const dead=t>A.dies0;shake(t,A.dies0,.35,16);myPhone(290,900,1,{pct:t>A.camera0?30:30,dead,txt:null});
  if(t>A.camera0-.1&&!dead){ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(290,1100,36,0,7);ctx.fill();}
  photoHost(t,{x:820,y:780,sc:.8,poses:[[0,'point'],[A.dies0,'shock']],exprs:[[0,'happy'],[A.dies0,'surprised']]});
  inAt(t,A.thirty0-.1,p=>scaled(290,520,p,()=>label(0,0,'30% LEFT',{size:48,col:K.ok,fg:'#fff'})));
  inAt(t,A.dies0-.05,p=>scaled(540,1380,p,()=>bigText(0,0,'PHONE DIED',110,K.bad,{stroke:'#fff'})));
  headline(t,'SNOW TRIP, MANALI',.05,{y:280,size:100,col:K.iceD,fg:'#fff'});}
function sLying(t,a,b){bgDark();myPhone(540,900,1,{pct:30});
  inAt(t,A.lying1-.1,p=>scaled(540,1270,p,()=>bigText(0,0,'LYING?',110,C.gold,{stroke:C.navy})));
  inAt(t,A.not1-.1,p=>scaled(540,520,p,()=>label(0,0,'NOT EXACTLY',{size:54,col:'#fff',fg:C.navy})));
  headline(t,'WAS IT?',a+.05,{y:300,col:C.gold,fg:C.navy,size:120});}
function sIons(t,a,b){bgStudio('#FEF9C3','#FDE68A');cell(110,700,860,460,t,.6,0);
  inAt(t,A.ions2-.1,p=>scaled(540,600,p,()=>label(0,0,'LITHIUM IONS ON THE MOVE',{size:42,col:C.navy,fg:'#fff'})));
  inAt(t,A.liquid2-.1,p=>scaled(540,1260,p,()=>label(0,0,'THROUGH A LIQUID',{size:46,col:'#A16207',fg:'#fff'})));
  headline(t,'INSIDE YOUR BATTERY',a+.05,{y:300,col:'#A16207',fg:'#fff',size:96});}
function sCold(t,a,b){bgStudio('#E0F2FE','#BAE6FD');cell(110,640,860,420,t,.12,1);
  inAt(t,A.ghee3-.15,p=>scaled(300,1240,p,()=>{ctx.fillStyle='#E2E8F0';rr(-90,-110,180,200,30);ctx.fill();ctx.fillStyle=K.ghee;rr(-76,-70,152,150,24);ctx.fill();ctx.fillStyle='#B45309';rr(-100,-130,200,40,12);ctx.fill();}));
  inAt(t,A.ghee3-.1,p=>scaled(700,1210,p,()=>label(0,0,'LIKE GHEE IN WINTER',{size:40,col:C.navy,fg:'#fff'})));
  inAt(t,A.slow3-.1,p=>scaled(700,1320,p,()=>label(0,0,'IONS SLOW DOWN',{size:40,col:K.iceD,fg:'#fff'})));
  headline(t,'THE COLD HITS',a+.05,{y:300,col:K.iceD,fg:'#fff',size:116});}
function sBurst(t,a,b){bgDark();const v=t<A.drops4-.1?.75:lerp(.75,.12,eOut(clamp(prog(t,A.drops4-.1,.5))));
  ctx.fillStyle='#fff';rr(160,640,260,190,30);ctx.fill();ctx.fillStyle='#0F172A';ctx.beginPath();ctx.arc(290,735,60,0,7);ctx.fill();if(t>A.burst4-.1&&Math.floor(t*6)%2){ctx.fillStyle='rgba(255,255,255,.8)';ctx.beginPath();ctx.arc(290,735,140,0,7);ctx.fill();}
  ctx.save();ctx.fillStyle='#F8FAFC';rr(560,600,400,400,30);ctx.fill();ctx.restore();meter(760,880,150,v,'VOLTAGE');
  inAt(t,A.burst4-.1,p=>scaled(290,960,p,()=>label(0,0,'POWER BURST!',{size:42,col:C.gold,fg:C.navy})));
  inAt(t,A.drops4-.1,p=>scaled(540,1300,p,()=>bigText(0,0,'VOLTAGE DROPS',96,K.bad,{stroke:'#fff'})));
  headline(t,'OPEN THE CAMERA',a+.05,{y:300,col:C.gold,fg:C.navy,size:104});}
function sShut(t,a,b){bgDark();const dead=t>A.shuts5+.4;myPhone(540,900,1,{dead,txt:t>A.empty5-.2?'Shutting down…':null,col:'#111827'});
  inAt(t,A.empty5-.1,p=>scaled(540,520,p,()=>label(0,0,'PHONE THINKS: EMPTY',{size:46,col:C.gold,fg:C.navy})));
  inAt(t,A.protect5-.1,p=>scaled(540,1340,p,()=>label(0,0,'SHUTS DOWN TO PROTECT ITSELF',{size:38,col:'#fff',fg:C.navy})));
  headline(t,'SAFETY CUT-OFF',a+.05,{y:300,col:K.bad,fg:'#fff',size:112});}
function sNumbers(t,a,b){bgStudio('#F8FAFC','#E2E8F0');const p1=clamp(prog(t,A.full6-.2,.6)),p2=clamp(prog(t,A.half6-.2,.6));
  ctx.fillStyle=K.ok;rr(200,1200-560*p1,260,560*p1,20);ctx.fill();ctx.fillStyle=K.iceD;rr(620,1200-280*p2,260,280*p2,20);ctx.fill();
  ctx.fillStyle=C.navy;ctx.fillRect(160,1200,760,8);
  if(p1>0){bigText(330,1170-560*p1-30,'100%',72,K.ok,{stroke:'#fff'});label(330,1270,'ROOM TEMP',{size:36,col:C.navy,fg:'#fff'});}
  if(p2>0){bigText(750,1170-280*p2-30,'~50%',72,K.iceD,{stroke:'#fff'});label(750,1270,'−18 °C',{size:40,col:K.iceD,fg:'#fff'});}
  note(540,440,'Battery University (BU-502): typical figure, varies by battery',{size:26});
  headline(t,'HALF THE POWER',a+.05,{y:300,col:K.iceD,fg:'#fff',size:116});}
function sTwist(t,a,b){studio(t,{zoom:1.05,dim:.15});photoHost(t,{x:810,y:780,sc:1.0,enter:a,poses:[[a,'point'],[A.back7-.3,'fist']],exprs:[[a,'suspicious'],[A.back7,'excited']]});
  [['CHARGE NOT GONE',A.gone7,C.gold,C.navy],['WARM IT UP',A.warm7,'#fff',C.navy],['IT COMES BACK',A.back7,K.ok,'#fff']].forEach((r,i)=>inAt(t,r[1]-.1,p=>scaled(290,760+i*160,p,()=>label(0,0,r[0],{size:44,col:r[2],fg:r[3]}))));
  headline(t,'THE TWIST',a+.05,{y:280,col:C.red,fg:'#fff',size:110});}
function sTips(t,a,b){bgStudio('#ECFEFF','#A5F3FC');ctx.fillStyle='#fff';rr(140,560,120,640,60);ctx.fill();const lv=clamp(prog(t,A.zero8,1));ctx.fillStyle=K.ok;rr(165,1180-400*lv,70,400*lv,30);ctx.fill();ctx.fillStyle=K.bad;ctx.beginPath();ctx.arc(200,1200,80,0,7);ctx.fill();
  inAt(t,A.zero8-.1,p=>scaled(560,640,p,()=>label(0,0,'BUILT FOR 0–35 °C',{size:50,col:C.navy,fg:'#fff'})));
  inAt(t,A.pocket8-.1,p=>scaled(620,860,p,()=>{ctx.fillStyle='#1E3A8A';rr(-200,-110,400,240,30);ctx.fill();ctx.fillStyle='#0F172A';rr(-60,-160,120,200,20);ctx.fill();label(0,170,'INNER POCKET',{size:40,col:K.ok,fg:'#fff'});}));
  inAt(t,A.charge8-.1,p=>scaled(620,1180,p,()=>{label(0,0,"DON'T CHARGE WHILE FREEZING",{size:34,col:K.bad,fg:'#fff'});}));
  headline(t,'WINTER RULES',a+.05,{y:300,col:'#0E7490',fg:'#fff',size:116});}
function sPayoff(t,a,b){snowBg(t);photoHost(t,{x:800,y:780,sc:1.0,enter:a,poses:[[a,'explain'],[A.cold9-.4,'shrug']],exprs:[[a,'happy'],[A.cold9,'smirk']]});
  myPhone(280,840,.75,{pct:30});
  inAt(t,A.lie9-.1,p=>scaled(280,520,p,()=>label(0,0,"IT DIDN'T LIE",{size:44,col:C.navy,fg:'#fff'})));
  inAt(t,A.cold9-.1,p=>scaled(300,1170,p,()=>bigText(0,0,'JUST COLD. LIKE YOU.',60,K.iceD,{stroke:'#fff'})));
  headline(t,'BATTERY: NOT GUILTY',a+.05,{y:280,col:K.iceD,fg:'#fff',size:96});}
