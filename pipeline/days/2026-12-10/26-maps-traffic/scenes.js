// ---------- reel 26: how Google Maps knows the road is jammed ----------
const K={red:'#EF4444',green:'#22C55E',amber:'#F59E0B',map:'#E8EEF3',road:'#FFFFFF',blue:'#2563EB'};
function mapBg(x,y,w,h){ctx.save();ctx.fillStyle=K.map;rr(x,y,w,h,30);ctx.fill();ctx.clip();ctx.fillStyle='#CDE8C8';ctx.beginPath();ctx.ellipse(x+w*.8,y+h*.2,w*.18,h*.12,0,0,7);ctx.fill();ctx.fillStyle='#BFDBFE';ctx.fillRect(x,y+h*.82,w,h*.08);
  ctx.strokeStyle='#fff';ctx.lineWidth=14;for(let i=1;i<4;i++){ctx.beginPath();ctx.moveTo(x+w*i/4,y);ctx.lineTo(x+w*i/4-40,y+h);ctx.stroke();}ctx.restore();}
function road(x0,y0,x1,y1,col,lw=34,p=1){ctx.save();ctx.lineCap='round';ctx.strokeStyle='#fff';ctx.lineWidth=lw+14;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();
  ctx.strokeStyle=col;ctx.lineWidth=lw;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(lerp(x0,x1,p),lerp(y0,y1,p));ctx.stroke();ctx.restore();}
function dots(x0,y0,x1,y1,n,t,spd,col=K.blue){for(let i=0;i<n;i++){const u=((i/n)+t*spd)%1;const x=lerp(x0,x1,u),y=lerp(y0,y1,u);ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(x,y,15,0,7);ctx.fill();ctx.fillStyle=col;ctx.beginPath();ctx.arc(x,y,10,0,7);ctx.fill();}}
function speedo(x,y,s,frac,txt,col){ctx.save();ctx.translate(x,y);ctx.lineWidth=s*.16;ctx.strokeStyle='rgba(255,255,255,.25)';ctx.beginPath();ctx.arc(0,0,s,Math.PI,0);ctx.stroke();ctx.strokeStyle=col;ctx.beginPath();ctx.arc(0,0,s,Math.PI,Math.PI+Math.PI*frac);ctx.stroke();
  ctx.rotate(Math.PI*frac-Math.PI/2);ctx.fillStyle='#fff';ctx.fillRect(-6,-s*.9,12,s*.9);ctx.restore();ctx.font=`${s*.42}px Anton`;ctx.fillStyle=col;ctx.textAlign='center';ctx.fillText(txt,x,y+s*.5);}
function cart(x,y,s,t){ctx.save();ctx.translate(x,y);ctx.fillStyle='#DC2626';rr(-s,-s*.55,s*2,s*.6,s*.08);ctx.fill();const cols=['#111827','#334155','#1E293B'];
  for(let i=0;i<9;i++){ctx.fillStyle=cols[i%3];rr(-s*.9+i*s*.2,-s*.95,s*.16,s*.42,s*.03);ctx.fill();ctx.fillStyle='#60A5FA';ctx.fillRect(-s*.88+i*s*.2,-s*.9,s*.12,s*.3);}
  ctx.strokeStyle='#111827';ctx.lineWidth=s*.05;ctx.beginPath();ctx.moveTo(s,-s*.3);ctx.lineTo(s*1.5,-s*.75);ctx.stroke();ctx.fillStyle='#111827';[-s*.6,s*.6].forEach(wx=>{ctx.beginPath();ctx.arc(wx,s*.12,s*.17,0,7);ctx.fill();});ctx.restore();}
function cloud(x,y,s,col='#fff'){ctx.save();ctx.fillStyle=col;ctx.beginPath();ctx.arc(x-s*.5,y,s*.45,0,7);ctx.arc(x,y-s*.3,s*.6,0,7);ctx.arc(x+s*.55,y,s*.45,0,7);ctx.fill();ctx.fillRect(x-s*.5,y,s*1.05,s*.45);ctx.restore();}
function buildScenes(){A={};
  A.red=at('red');A.jam=at('jam');A.know=at('know');A.camera=at('camera');A.bengaluru=at('bengaluru');A.spy=at('spy');A.pocket=at('pocket');
  A.navigate=at('navigate');A.fast=at('fast');A.names=at('names');A.crawling=at('crawling');A.red2=at('red',1);A.sixty=at('sixty');A.green=at('green');
  A.history=at('history');A.monday=at('monday');A.ai=at('ai');A.predict=at('predict');A.started=at('started');
  A.twist=at('twist');A.berlin=at('berlin');A.ninety=at('ninety');A.handcart=at('handcart');A.empty=at('empty');A.red3=at('red',2);A.zero=at('zero');
  A.drivers=at('drivers');A.away=at('away');A.empty2=at('empty',1);A.cars=at('cars',1);A.phones2=at('phones',3);A.yours=at('yours');
  buildFromLines([sHook,sSpy,sShare,sRed,sGreen,sHistory,sAI,sTwist,sCart,sReroute,sPayoff],[1,0,0,0,0,0,0,1,0,0,1]);}
function sHook(t,a,b){studio(t,{zoom:lerp(1.12,1.03,eIO(prog(t,a,b-a)))});photoHost(t,{x:780,y:760,sc:1.05,poses:[[0,'point'],[A.know-.5,'shrug']],exprs:[[0,'surprised'],[A.know-.5,'suspicious']]});
  inAt(t,.05,p=>scaled(290,930,p,()=>{mapBg(-210,-330,420,660);road(-150,280,150,-280,K.green,30);road(-150,280,150,-280,K.red,30,clamp(prog(t,A.red-.3,1)));pinDot(-150,280);}));
  headline(t,t<A.know-.5?'YOUR ROAD\nTURNS RED':'HOW DOES\nIT KNOW?',t<A.know-.5?.05:A.know-.5,{y:270,size:94,col:t<A.know-.5?K.red:C.navy,fg:'#fff'});dust(t);}
function pinDot(x,y){ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(x,y,22,0,7);ctx.fill();ctx.fillStyle=K.blue;ctx.beginPath();ctx.arc(x,y,14,0,7);ctx.fill();}
function sSpy(t,a,b){bgStudio('#FEF3C7','#FCD34D');inAt(t,A.camera-.3,p=>scaled(300,850,p,()=>{ctx.fillStyle='#334155';rr(-120,-60,200,120,20);ctx.fill();ctx.beginPath();ctx.moveTo(80,-30);ctx.lineTo(150,-60);ctx.lineTo(150,60);ctx.lineTo(80,30);ctx.fill();ctx.fillStyle='#94A3B8';ctx.beginPath();ctx.arc(-20,0,36,0,7);ctx.fill();cross(0,0,110,1);}));
  inAt(t,A.camera+.3,p=>label(300,1050,'NOT ON EVERY ROAD',{size:40,col:C.navy,a:clamp(p)}));
  inAt(t,A.spy-.2,p=>scaled(780,950,p,()=>{ctx.fillStyle='#1E3A8A';rr(-170,-200,340,420,40);ctx.fill();ctx.fillStyle='#172554';rr(-150,-200,300,60,20);ctx.fill();phone(0,-90,300,{glow:.8});}));
  inAt(t,A.pocket-.2,p=>label(780,1300,'THE SPY',{size:60,col:K.red,fg:'#fff',a:clamp(p)}));headline(t,'BENGALURU TRAFFIC',a+.05,{y:300,col:C.navy,fg:'#fff',size:96});}
function sShare(t,a,b){bgDark();mapBg(140,560,800,700);road(220,1180,860,640,'#94A3B8',34);if(t>a+.2)dots(220,1180,860,640,6,t,.12);
  cloud(540,470+0,0);inAt(t,A.fast-.4,p=>{ctx.globalAlpha=clamp(p);for(let i=0;i<6;i++){const u=((i/6)+t*.12)%1;const x=lerp(220,860,u),y=lerp(1180,640,u);ctx.strokeStyle='rgba(56,189,248,.5)';ctx.setLineDash([8,10]);ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(540,600);ctx.stroke();ctx.setLineDash([]);}ctx.globalAlpha=1;});
  inAt(t,A.fast-.3,p=>label(540,620,'SPEED + LOCATION',{size:48,col:'#38BDF8',fg:C.navy,a:clamp(p)}));
  inAt(t,A.names-.3,p=>label(540,1360,'POOLED. NO NAMES.',{size:54,col:C.gold,fg:C.navy,a:clamp(p)}));
  note(540,520,'Google: aggregate location data from people navigating',{size:26,col:'rgba(255,255,255,.75)'});headline(t,'THE SECRET',a+.05,{y:300,col:'#38BDF8',fg:C.navy,size:110});}
function sRed(t,a,b){bgDark();mapBg(140,560,800,560);const p=clamp(prog(t,A.red2-.4,.6));road(200,1000,880,700,p>0?K.red:'#94A3B8',40,1);dots(200,1000,880,700,14,t,.015);
  speedo(540,1300,130,.08,'5 KM/H',K.red);headline(t,'CRAWLING = RED',a+.05,{y:300,col:K.red,fg:'#fff',size:110});}
function sGreen(t,a,b){bgDark();mapBg(140,560,800,560);road(200,1000,880,700,K.green,40,1);dots(200,1000,880,700,4,t,.5);
  speedo(540,1300,130,.6,'60 KM/H',K.green);headline(t,'ZOOMING = GREEN',a+.05,{y:300,col:K.green,fg:C.navy,size:104});}
function sHistory(t,a,b){bgStudio('#E0E7FF','#A5B4FC');const days=['M','T','W','T','F','S','S'];const hts=[.95,.8,.75,.78,.85,.4,.3];
  days.forEach((d,i)=>{const x=200+i*115;const h=clamp(prog(t,a+.2+i*.06,.4))*hts[i]*520;ctx.fillStyle=i==0?K.red:'#6366F1';rr(x-40,1250-h,80,h,12);ctx.fill();ctx.font='44px Anton';ctx.fillStyle=C.navy;ctx.textAlign='center';ctx.fillText(d,x,1310);});
  inAt(t,A.monday-.2,p=>label(330,620,'MONDAY 9 AM',{size:52,col:K.red,fg:'#fff',a:clamp(p)}));headline(t,'+ HISTORY',a+.05,{y:300,col:'#4338CA',fg:'#fff',size:120});}
function sAI(t,a,b){bgDark();label(250,700,'LIVE',{size:56,col:'#38BDF8',fg:C.navy});label(250,950,'HISTORY',{size:56,col:'#818CF8',fg:'#fff'});
  inAt(t,A.ai-.2,p=>scaled(560,820,p,()=>{chip(0,0,110,C.gold,1);ctx.font='60px Anton';ctx.fillStyle=C.navy;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('AI',0,0);}));
  if(t>A.ai){ctx.strokeStyle='rgba(255,255,255,.5)';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(390,700);ctx.lineTo(450,790);ctx.moveTo(420,950);ctx.lineTo(450,860);ctx.stroke();}
  inAt(t,A.predict-.2,p=>{ctx.globalAlpha=clamp(p);lineChart(160,1080,760,260,[.2,.25,.3,.5,.8,.9],clamp(prog(t,A.predict,1.4)),K.red,10);ctx.globalAlpha=1;});
  inAt(t,A.started-.4,p=>label(540,1400,'JAM PREDICTED',{size:52,col:K.red,fg:'#fff',a:clamp(p)}));
  note(540,520,'Google Maps with DeepMind graph neural networks, 2020',{size:26,col:'rgba(255,255,255,.75)'});headline(t,'AI PREDICTS',a+.05,{y:300,col:C.gold,fg:C.navy,size:110});}
function sTwist(t,a,b){studio(t,{zoom:1.05,dim:.1});photoHost(t,{x:760,y:770,sc:1.02,enter:a,poses:[[a,'point'],[A.ninety-.3,'shrug']],exprs:[[a,'suspicious'],[A.berlin,'surprised'],[A.handcart,'smirk']]});
  inAt(t,A.ninety-.2,p=>scaled(270,900,p,()=>{cart(-20,0,150,t);label(0,170,'99 PHONES',{size:56,col:C.red,fg:'#fff'});}));
  note(270,1140,'Simon Weckert, Berlin, 2020',{size:26,col:'rgba(255,255,255,.85)'});headline(t,t<A.berlin-.2?'THE TWIST':'BERLIN, 2020',t<A.berlin-.2?a+.05:A.berlin-.2,{y:280,col:C.red,size:110});}
function sCart(t,a,b){bgDark();mapBg(140,560,800,640);const p=clamp(prog(t,A.red3-.6,1.2));road(200,1050,880,760,'#94A3B8',40,1);road(200,1050,880,760,K.red,40,p);
  const u=clamp(prog(t,a,b-a));cart(lerp(260,820,u),lerp(990,740,u)-20,70,t);
  inAt(t,A.zero-.3,p=>scaled(540,1360,p,()=>bigText(0,0,'0 CARS',130,C.gold,{stroke:'#0B0D1E'})));headline(t,'EMPTY STREET.\nRED ROAD.',a+.05,{y:280,col:K.red,fg:'#fff',size:94});}
function sReroute(t,a,b){bgDark();mapBg(140,560,800,700);road(220,1150,860,650,K.red,36,1);
  const p=clamp(prog(t,A.away-.6,1.2));ctx.save();ctx.strokeStyle=K.blue;ctx.lineWidth=18;ctx.lineCap='round';ctx.setLineDash([2,30]);ctx.beginPath();ctx.moveTo(220,1150);ctx.quadraticCurveTo(220,640,lerp(220,860,p),lerp(1150,650,p)*0+650);ctx.stroke();ctx.restore();
  inAt(t,A.drivers-.2,p=>label(540,1380,'DRIVERS SENT AWAY',{size:54,col:K.blue,fg:'#fff',a:clamp(p)}));
  inAt(t,A.empty2-.2,p=>label(560,900,'TOTALLY EMPTY',{size:44,col:'#fff',fg:K.red,a:clamp(p)}));headline(t,'REROUTED',a+.05,{y:300,col:K.blue,fg:'#fff',size:120});}
function sPayoff(t,a,b){studio(t,{zoom:lerp(1.03,1.1,eIO(prog(t,a,b-a)))});photoHost(t,{x:540,y:740,sc:1.1,enter:a,poses:[[a,'explain'],[A.phones2-.3,'point']],exprs:[[a,'happy'],[A.phones2-.3,'excited']]});
  if(t<A.phones2-.4)headline(t,'IT\'S NOT\nCOUNTING CARS',a+.05,{y:270,size:92,col:C.navy});else headline(t,'IT\'S COUNTING\nPHONES. YOURS TOO.',A.phones2-.4,{y:270,col:C.gold,fg:C.navy,size:88});dust(t,'rgba(255,220,140,.7)',40);}
