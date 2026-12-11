// ---------- reel 28: how a 3 V mosquito bat makes a 1000+ V spark ----------
const K={zap:'#60A5FA',hot:'#F43F5E',volt:'#FACC15',green:'#22C55E',bat:'#F97316'};
const aw=(w,li)=>{for(const x of WORDS)if(x[3]===li&&norm(x[0])===norm(w))return x[1];console.error('anchor missing',w,li);return LS(li);};
function racket(x,y,s,t,{glow=0,rot=-.25}={}){ctx.save();ctx.translate(x,y);ctx.rotate(rot);
  ctx.fillStyle='#F97316';rr(-s*.07,s*.42,s*.14,s*.62,s*.05);ctx.fill();ctx.fillStyle='#C2410C';rr(-s*.05,s*.62,s*.1,s*.08,s*.02);ctx.fill();
  ctx.fillStyle='#EF4444';ctx.beginPath();ctx.arc(0,s*.85,s*.028,0,7);ctx.fill();
  if(glow){ctx.shadowColor=K.zap;ctx.shadowBlur=60*glow;}
  ctx.lineWidth=s*.05;ctx.strokeStyle='#F97316';ctx.beginPath();ctx.ellipse(0,0,s*.34,s*.44,0,0,7);ctx.stroke();ctx.shadowBlur=0;
  ctx.save();ctx.beginPath();ctx.ellipse(0,0,s*.32,s*.42,0,0,7);ctx.clip();
  ctx.strokeStyle=glow?`rgba(147,197,253,${.5+.5*glow})`:'rgba(203,213,225,.85)';ctx.lineWidth=s*.008;
  for(let i=-12;i<=12;i++){ctx.beginPath();ctx.moveTo(i*s*.03,-s*.5);ctx.lineTo(i*s*.03,s*.5);ctx.stroke();}
  ctx.strokeStyle='rgba(148,163,184,.6)';for(let i=-16;i<=16;i++){ctx.beginPath();ctx.moveTo(-s*.4,i*s*.03);ctx.lineTo(s*.4,i*s*.03);ctx.stroke();}ctx.restore();ctx.restore();}
function mosquito(x,y,s,t,{dead=0}={}){ctx.save();ctx.translate(x,y);if(dead)ctx.rotate(dead*1.2);
  const f=dead?0:Math.sin(t*60)*.5;ctx.fillStyle='rgba(203,213,225,.7)';ctx.beginPath();ctx.ellipse(-s*.15,-s*.25,s*.32,s*.12,-.6+f,0,7);ctx.fill();ctx.beginPath();ctx.ellipse(s*.15,-s*.25,s*.32,s*.12,.6-f,0,7);ctx.fill();
  ctx.strokeStyle='#1F2937';ctx.lineWidth=s*.035;for(let i=-1;i<=1;i++){ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(-s*.45,s*.25+i*s*.15);ctx.moveTo(0,0);ctx.lineTo(s*.45,s*.25+i*s*.15);ctx.stroke();}
  ctx.fillStyle=dead?'#111':'#374151';ctx.beginPath();ctx.ellipse(0,s*.25,s*.1,s*.38,0,0,7);ctx.fill();ctx.beginPath();ctx.arc(0,-s*.18,s*.12,0,7);ctx.fill();
  ctx.beginPath();ctx.moveTo(0,-s*.25);ctx.lineTo(0,-s*.6);ctx.stroke();ctx.restore();}
function cell(x,y,s,txt='3V'){ctx.save();ctx.translate(x,y);ctx.fillStyle='#111827';rr(-s*.3,-s*.5,s*.6,s,s*.08);ctx.fill();ctx.fillStyle=K.green;rr(-s*.3,-s*.5,s*.6,s*.3,s*.08);ctx.fill();
  ctx.fillStyle='#9CA3AF';rr(-s*.1,-s*.6,s*.2,s*.12,s*.03);ctx.fill();ctx.font=`${s*.28}px Anton`;ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(txt,0,s*.12);ctx.restore();}
function bolt(x,y,s,col=K.volt,a=1){ctx.save();ctx.globalAlpha=a;ctx.translate(x,y);ctx.shadowColor=col;ctx.shadowBlur=40;ctx.fillStyle=col;ctx.beginPath();
  ctx.moveTo(s*.1,-s*.5);ctx.lineTo(-s*.25,s*.05);ctx.lineTo(0,s*.05);ctx.lineTo(-s*.12,s*.5);ctx.lineTo(s*.28,-s*.08);ctx.lineTo(s*.02,-s*.08);ctx.closePath();ctx.fill();ctx.restore();}
function spark(x,y,r,t,a=1){ctx.save();ctx.globalAlpha=a;ctx.strokeStyle='#E0F2FE';ctx.shadowColor=K.zap;ctx.shadowBlur=40;ctx.lineWidth=6;
  for(let k=0;k<7;k++){const an=k/7*6.28+rand(Math.floor(t*20)+k)*0.8;ctx.beginPath();ctx.moveTo(x,y);let px=x,py=y;for(let j=1;j<=4;j++){const rr2=r*j/4;px=x+Math.cos(an)*rr2+(rand(k*9+j+Math.floor(t*20))-.5)*r*.25;py=y+Math.sin(an)*rr2+(rand(k*7+j+Math.floor(t*25))-.5)*r*.25;ctx.lineTo(px,py);}ctx.stroke();}
  ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(x,y,r*.18,0,7);ctx.fill();ctx.restore();}
function sqWave(x,y,w,h,t,col=K.bat,n=9){ctx.save();ctx.strokeStyle=col;ctx.lineWidth=8;ctx.lineJoin='round';ctx.beginPath();for(let i=0;i<=400;i++){const u=i/400,ph=(u*n+t*1.5)%1,v=ph<.5?1:0,X=x+u*w,Y=y-v*h;i?ctx.lineTo(X,Y):ctx.moveTo(X,Y);}ctx.stroke();ctx.restore();}
function sineWave(x,y,w,h,t,col=K.zap){ctx.save();ctx.strokeStyle=col;ctx.lineWidth=8;ctx.beginPath();for(let i=0;i<=300;i++){const u=i/300,X=x+u*w,Y=y-Math.sin(u*28-t*8)*h;i?ctx.lineTo(X,Y):ctx.moveTo(X,Y);}ctx.stroke();ctx.restore();}
function coil(x,y,s,turns,col){ctx.save();ctx.strokeStyle=col;ctx.lineWidth=s*.06;for(let i=0;i<turns;i++){ctx.beginPath();ctx.ellipse(x,y-s*.45+i*(s*.9/turns),s*.32,s*.06,0,0,Math.PI);ctx.stroke();}ctx.restore();}
function transformer(x,y,s){ctx.save();ctx.fillStyle='#475569';rr(x-s*.75,y-s*.6,s*1.5,s*.18,8);ctx.fill();rr(x-s*.75,y+s*.42,s*1.5,s*.18,8);ctx.fill();rr(x-s*.75,y-s*.6,s*.18,s*1.2,8);ctx.fill();rr(x+s*.57,y-s*.6,s*.18,s*1.2,8);ctx.fill();
  ctx.fillStyle='#64748B';rr(x-s*.09,y-s*.6,s*.18,s*1.2,8);ctx.fill();coil(x-s*.38,y,s*.9,5,'#F59E0B');coil(x+s*.38,y,s*.9,16,'#EF4444');ctx.restore();}
function ladder(x,y,w,h,p){ctx.save();ctx.strokeStyle='#E5E7EB';ctx.lineWidth=7;const n=4;for(let i=0;i<n;i++){if(p<i/n)break;const yy=y+h-i*h/n;
  ctx.beginPath();ctx.moveTo(x,yy);ctx.lineTo(x+w*.4,yy-h/n*.5);ctx.stroke();ctx.fillStyle=K.volt;ctx.beginPath();ctx.moveTo(x+w*.4,yy-h/n*.5-22);ctx.lineTo(x+w*.4,yy-h/n*.5+22);ctx.lineTo(x+w*.4+34,yy-h/n*.5);ctx.closePath();ctx.fill();
  ctx.fillStyle='#93C5FD';ctx.fillRect(x+w*.62,yy-h/n*.5-30,12,60);ctx.fillRect(x+w*.62+26,yy-h/n*.5-30,12,60);ctx.beginPath();ctx.moveTo(x+w*.4+34,yy-h/n*.5);ctx.lineTo(x+w*.62,yy-h/n*.5);ctx.moveTo(x+w*.62+38,yy-h/n*.5);ctx.lineTo(x+w,yy-h/n);ctx.stroke();}ctx.restore();}
function finger(x,y,s,rot=0){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.fillStyle='#E0A97E';rr(-s*.18,-s*.1,s*.36,s*1.1,s*.18);ctx.fill();ctx.fillStyle='#F8D9C4';rr(-s*.12,-s*.05,s*.24,s*.26,s*.1);ctx.fill();ctx.restore();}
function buildScenes(){A={};
  A.battery=aw('battery',0);A.killer=aw('killer',0);A.tickle=aw('tickle',1);A.thousand=aw('thousand',1);A.plant=aw('plant',2);A.circuit=aw('circuit',2);A.thousands=aw('thousands',2);
  A.transformer=aw('transformer',3);A.hundred=aw('hundred',3);A.ladder=aw('ladder',4);A.stacks=aw('stacks',4);A.thousand2=aw('thousand',4);
  A.middle=aw('middle',5);A.outer=aw('outer',5);A.touches=aw('touches',6);A.tak=aw('tak',6);A.spark2=aw('spark',6);A.touch=aw('touch',7);A.sting=aw('sting',7);
  A.capacitor=aw('capacitor',8);A.current=aw('current',8);A.milliamps=aw('milliamps',8);A.finger=aw('finger',9);A.magic=aw('magic',10);A.lightning=aw('lightning',10);
  buildFromLines([sHook,sTickle,sPlant,sTrans,sLadder,sNet,sZap,sTwist,sWhy,sFinger,sPayoff],[1,0,0,0,0,0,0,1,0,0,1]);}
function sHook(t,a,b){studio(t,{zoom:lerp(1.12,1.03,eIO(prog(t,a,b-a)))});photoHost(t,{x:760,y:760,sc:1.02,poses:[[0,'point'],[A.killer-.4,'shrug']],exprs:[[0,'surprised'],[A.killer-.4,'suspicious']]});
  inAt(t,.05,p=>scaled(260,820,p,()=>racket(0,0,480,t,{glow:t>A.killer?1:0})));inAt(t,A.battery-.2,p=>scaled(470,1160,p,()=>cell(0,0,120)));
  if(t>A.killer)spark(260,700,90,t);headline(t,t<A.killer-.2?'3 VOLT BATTERY':'KILLER SPARK?',t<A.killer-.2?.05:A.killer-.2,{y:280,size:100,col:t<A.killer-.2?C.navy:K.hot,fg:'#fff'});dust(t);}
function sTickle(t,a,b){bgStudio('#E0F2FE','#93C5FD');inAt(t,a+.05,p=>scaled(300,800,p,()=>{cell(0,0,220);}));inAt(t,a+.1,p=>scaled(760,780,p,()=>mosquito(0,0,240,t)));
  inAt(t,A.tickle,p=>scaled(760,1050,p,()=>label(0,0,'NOT EVEN A TICKLE',{size:46,col:C.navy,fg:'#fff'})));
  inAt(t,A.thousand-.3,p=>scaled(540,1300,p,()=>bigText(0,0,'NEED 1000+ V',130,K.hot,{stroke:'#fff'})));headline(t,'3 V vs MOSQUITO',a+.05,{y:300,col:K.bat,fg:'#fff',size:104});}
function sPlant(t,a,b){bgDark();inAt(t,a+.05,p=>scaled(540,720,p,()=>{ctx.fillStyle='#F97316';rr(-110,-200,220,400,40);ctx.fill();ctx.fillStyle='rgba(15,23,42,.85)';rr(-90,-180,180,360,30);ctx.fill();cell(0,60,140);chip(0,-90,90,K.zap,.6);}));
  inAt(t,A.plant-.2,p=>label(540,1000,'A TINY POWER PLANT',{size:54,col:C.gold,fg:C.navy,a:clamp(p)}));
  inAt(t,A.circuit,p=>{ctx.globalAlpha=clamp(p);sqWave(140,1290,800,150,t);ctx.globalAlpha=1;});inAt(t,A.thousands-.2,p=>label(540,1380,'ON-OFF, 1000s OF TIMES A SECOND',{size:40,col:'#fff',fg:C.navy,a:clamp(p)}));
  headline(t,'INSIDE THE HANDLE',a+.05,{y:300,col:K.bat,fg:'#fff',size:104});}
function sTrans(t,a,b){bgStudio('#FEF3C7','#FCD34D');sqWave(80,820,250,100,t,K.bat,4);inAt(t,A.transformer-.2,p=>scaled(540,780,p,()=>transformer(0,0,300)));
  inAt(t,A.transformer+.3,p=>{ctx.globalAlpha=clamp(p);sineWave(750,780,250,70,t,K.hot);ctx.globalAlpha=1;});
  note(205,940,'3 V',{size:44,col:C.navy});counter(540,1180,3,300,t,A.transformer+.2,Math.max(.6,A.hundred-A.transformer),v=>Math.round(v)+' V',150,K.hot,{stroke:'#fff'});
  inAt(t,A.hundred,p=>label(540,1360,'A FEW HUNDRED VOLTS',{size:50,col:C.navy,a:clamp(p)}));headline(t,'STEP 1: TRANSFORMER',a+.05,{y:300,col:C.navy,size:96});}
function sLadder(t,a,b){bgDark();ladder(180,620,720,620,clamp(prog(t,A.ladder-.2,1.2)));
  inAt(t,A.ladder,p=>label(540,560,'DIODES + CAPACITORS',{size:46,col:K.volt,fg:C.navy,a:clamp(p)}));
  counter(540,1340,300,1000,t,A.stacks,Math.max(.6,A.thousand2-A.stacks+.3),v=>(v>=940?'1000+':Math.round(v))+' V',150,K.volt,{stroke:'#0B0D1E'});headline(t,'STEP 2: STACK IT',a+.05,{y:300,col:K.volt,fg:C.navy,size:104});}
function sNet(t,a,b){bgStudio('#DBEAFE','#93C5FD');const y0=820;
  inAt(t,a+.05,p=>{ctx.globalAlpha=clamp(p);[[-1,'#64748B'],[0,K.hot],[1,'#64748B']].forEach(([k,c])=>{ctx.strokeStyle=c;ctx.lineWidth=k?10:14;ctx.beginPath();ctx.moveTo(140,y0+k*150);ctx.lineTo(940,y0+k*150);ctx.stroke();
    for(let i=0;i<14;i++){ctx.beginPath();ctx.arc(170+i*58,y0+k*150,k?8:10,0,7);ctx.fillStyle=c;ctx.fill();}});ctx.globalAlpha=1;});
  inAt(t,A.middle-.1,p=>label(540,y0-60,'MIDDLE: LIVE (1000+ V)',{size:42,col:K.hot,fg:'#fff',a:clamp(p)}));
  inAt(t,A.outer-.1,p=>{label(540,y0-210,'OUTER',{size:40,col:'#334155',fg:'#fff',a:clamp(p)});label(540,y0+230,'OUTER',{size:40,col:'#334155',fg:'#fff',a:clamp(p)});});
  if(t>A.middle)for(let i=0;i<5;i++){const q=(t*1.5+i/5)%1;ctx.fillStyle=`rgba(250,204,21,${1-q})`;ctx.beginPath();ctx.arc(140+q*800,y0,9,0,7);ctx.fill();}
  inAt(t,A.outer+.4,p=>label(540,1320,'3 LAYERS, A GAP BETWEEN',{size:46,col:C.navy,a:clamp(p)}));headline(t,'THE NET WAITS',a+.05,{y:300,col:C.navy,size:110});}
function sZap(t,a,b){bgDark();const y0=860;[[-1,'#64748B'],[0,K.hot],[1,'#64748B']].forEach(([k,c])=>{ctx.strokeStyle=c;ctx.lineWidth=k?10:14;ctx.beginPath();ctx.moveTo(140,y0+k*150);ctx.lineTo(940,y0+k*150);ctx.stroke();});
  const fly=clamp(prog(t,a,Math.max(.4,A.touches-a+.4)));const dead=t>A.tak;const my=dead?lerp(y0-75,1300,eIO(prog(t,A.tak+.6,1))):lerp(520,y0-75,eOut(fly));
  if(!dead||t<A.tak+.6)shake(t,A.tak,.5,24);mosquito(lerp(300,540,eOut(fly)),my,170,t,{dead:dead?clamp(prog(t,A.tak,.6)):0});
  if(t>A.tak&&t<A.tak+.7)spark(540,y0-75,200,t,1-prog(t,A.tak+.4,.3));
  if(t>A.tak-.05)bigText(540,1420,'TAK!',150,K.volt,{stroke:'#0B0D1E',sc:lerp(1.3,1,clamp(prog(t,A.tak,.3)))});
  inAt(t,A.touches,p=>label(540,560,'CIRCUIT COMPLETE',{size:52,col:K.zap,fg:C.navy,a:clamp(p)}));headline(t,'BRIDGE THE GAP',a+.05,{y:300,col:K.zap,fg:C.navy,size:104});}
function sTwist(t,a,b){studio(t,{zoom:1.05,dim:.1});photoHost(t,{x:760,y:770,sc:1.02,enter:a,poses:[[a,'point'],[A.sting-.5,'shrug']],exprs:[[a,'suspicious'],[A.touch,'surprised'],[A.sting-.2,'smirk']]});
  inAt(t,A.touch-.2,p=>scaled(250,900,p,()=>{racket(0,-60,420,t,{glow:.5,rot:0});finger(40,40,200,-.2);}));if(t>A.sting-.1&&t<A.sting+.9)spark(270,860,80,t);
  inAt(t,A.sting,p=>label(260,1240,'OUCH, A STING',{size:52,col:K.hot,fg:'#fff',a:clamp(p)}));
  note(260,1300,"Don't try this. Keep away from kids.",{size:28,col:'rgba(255,255,255,.85)'});
  headline(t,t<A.touch-.3?'THE TWIST':'SAME 1000+ V?',t<A.touch-.3?a+.05:A.touch-.3,{y:280,col:C.red,fg:'#fff',size:104});}
function sWhy(t,a,b){bgStudio('#DCFCE7','#86EFAC');inAt(t,A.capacitor-.2,p=>scaled(300,780,p,()=>{ctx.fillStyle='#1D4ED8';rr(-90,-150,180,300,40);ctx.fill();ctx.fillStyle='#93C5FD';rr(-90,-150,180,60,30);ctx.fill();
    ctx.font='44px Anton';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('CAP',0,40);}));inAt(t,A.capacitor+.2,p=>label(300,1000,'TINY CHARGE',{size:46,col:C.navy,a:clamp(p)}));
  inAt(t,A.current-.2,p=>scaled(780,790,p,()=>{ctx.strokeStyle='#14532D';ctx.lineWidth=14;ctx.beginPath();ctx.arc(0,0,150,Math.PI,0);ctx.stroke();ctx.save();ctx.rotate(-Math.PI/2+lerp(-1.2,-.9,clamp(prog(t,A.current,1))));ctx.fillStyle=K.hot;ctx.fillRect(-6,-140,12,140);ctx.restore();
    ctx.font='40px Anton';ctx.fillStyle=C.navy;ctx.textAlign='center';ctx.fillText('mA',0,70);}));inAt(t,A.milliamps-.2,p=>label(780,1000,'FEW MILLIAMPS',{size:46,col:C.navy,a:clamp(p)}));
  inAt(t,A.milliamps+.2,p=>scaled(540,1260,p,()=>bigText(0,0,'HIGH VOLTS, LOW KICK',90,K.green,{stroke:C.navy})));
  note(540,1110,'Safety limits: tiny stored charge, current under ~5 mA',{size:30,col:'rgba(15,23,42,.7)'});headline(t,'WHY YOU SURVIVE',a+.05,{y:300,col:'#166534',fg:'#fff',size:104});}
function sFinger(t,a,b){bgDark();const y0=860;[[-1,'#94A3B8'],[0,K.hot],[1,'#94A3B8']].forEach(([k,c])=>{ctx.strokeStyle=c;ctx.lineWidth=k?14:10;ctx.beginPath();ctx.moveTo(140,y0+k*90);ctx.lineTo(940,y0+k*90);ctx.stroke();});
  const fy=lerp(700,y0-150,eOut(clamp(prog(t,A.finger-.4,.8))));finger(540,fy-90,260,Math.PI);
  inAt(t,A.finger+.3,p=>{cross(760,y0-200,60,clamp(p),C.red);label(540,1180,'FINGER TOO BIG',{size:52,col:C.gold,fg:C.navy,a:clamp(p)});});
  inAt(t,A.finger+.6,p=>scaled(300,y0+10,p,()=>mosquito(0,0,90,t)));inAt(t,A.finger+.8,p=>label(540,1320,'MOSQUITO FITS',{size:52,col:K.zap,fg:C.navy,a:clamp(p)}));
  headline(t,'OUTER NET = GUARD',a+.05,{y:300,col:'#94A3B8',fg:C.navy,size:104});}
function sPayoff(t,a,b){studio(t,{zoom:lerp(1.03,1.1,eIO(prog(t,a,b-a)))});photoHost(t,{x:540,y:740,sc:1.1,enter:a,poses:[[a,'explain'],[A.lightning-.5,'explainWide']],exprs:[[a,'happy'],[A.lightning-.4,'excited']]});
  if(t>A.lightning-.2){bolt(200,700,260,K.volt,clamp(prog(t,A.lightning-.2,.3)));bolt(880,700,260,K.volt,clamp(prog(t,A.lightning-.1,.3)));}
  if(t<A.lightning-.3)headline(t,"TAK ISN'T MAGIC",a+.05,{y:270,size:110,col:C.navy});else headline(t,'3 V PRETENDING\nTO BE LIGHTNING',A.lightning-.3,{y:270,col:C.gold,fg:C.navy,size:92});dust(t,'rgba(255,220,140,.7)',40);}
