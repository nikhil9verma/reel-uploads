// ---------- reel 24: the inverter click ----------
const K={dc:'#F97316',ac:'#38BDF8',ok:'#22C55E',batt:'#1F2937'};
function fan(x,y,s,t,spd=1,blur=0){ctx.save();ctx.translate(x,y);ctx.fillStyle='#94A3B8';ctx.fillRect(-s*.05,-s*1.2,s*.1,s*1.1);ctx.rotate(t*spd*9);
  for(let i=0;i<3;i++){ctx.rotate(Math.PI*2/3);ctx.fillStyle=blur?'rgba(203,213,225,.55)':'#CBD5E1';ctx.beginPath();ctx.ellipse(s*.6,0,s*.6,s*.14,0,0,7);ctx.fill();}
  ctx.fillStyle='#64748B';ctx.beginPath();ctx.arc(0,0,s*.18,0,7);ctx.fill();ctx.restore();}
function invBox(x,y,s,disp='230V',lit=1){ctx.save();ctx.translate(x,y);ctx.shadowColor='rgba(0,0,0,.3)';ctx.shadowBlur=30;ctx.fillStyle='#F8FAFC';rr(-s,-s*.7,s*2,s*1.4,s*.12);ctx.fill();ctx.shadowBlur=0;
  ctx.fillStyle='#0F172A';rr(-s*.6,-s*.45,s*1.2,s*.45,s*.06);ctx.fill();ctx.font=`${s*.3}px Anton`;ctx.fillStyle=lit?'#4ADE80':'#334155';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(disp,0,-s*.22);
  ['#22C55E','#F59E0B','#EF4444'].forEach((c,i)=>{ctx.fillStyle=c;ctx.beginPath();ctx.arc(-s*.4+i*s*.4,s*.3,s*.08,0,7);ctx.fill();});ctx.restore();}
function battery(x,y,s,lvl=1){ctx.save();ctx.translate(x,y);ctx.fillStyle=K.batt;rr(-s,-s*.6,s*2,s*1.2,s*.1);ctx.fill();ctx.fillStyle='#EF4444';ctx.fillRect(-s*.7,-s*.78,s*.3,s*.18);ctx.fillStyle='#64748B';ctx.fillRect(s*.4,-s*.78,s*.3,s*.18);
  ctx.fillStyle='#334155';rr(-s*.8,-s*.35,s*1.6,s*.7,s*.06);ctx.fill();ctx.fillStyle='#22C55E';rr(-s*.8,-s*.35,s*1.6*lvl,s*.7,s*.06);ctx.fill();ctx.font=`${s*.32}px Anton`;ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('12V',0,0);ctx.restore();}
function wave(x,y,w,h,t,{sq=0,col=K.ac,gap=null,cyc=3}={}){ctx.save();ctx.strokeStyle=col;ctx.lineWidth=10;ctx.lineJoin='round';ctx.beginPath();for(let i=0;i<=200;i++){const u=i/200;const ph=u*cyc*2*Math.PI-t*4;let v=sq?Math.sign(Math.sin(ph)):Math.sin(ph);if(gap&&u>gap[0]&&u<gap[1])v=0;const X=x+u*w,Y=y-v*h/2;i?ctx.lineTo(X,Y):ctx.moveTo(X,Y);}ctx.stroke();ctx.restore();}
function buildScenes(){A={};
  A.out=at('out');A.click=at('click');A.stops=at('stops');A.click2=at('click',1);A.box=at('box');A.moment=at('moment');A.charges=at('charges');A.watches=at('watches');
  A.drops=at('drops');A.flips=at('flips');A.click3=at('click',2);A.dc=at('dc');A.ac=at('ac');A.fifty=at('fifty');A.switches=at('switches');A.transformer=at('transformer');A.thirty=at('thirty');
  A.twist=at('twist');A.lose=at('lose');A.twenty=at('twenty');A.swing=at('swing');A.blades=at('blades');A.hums=at('hums');A.square=at('square');A.gone=at('gone');
  buildFromLines([sHook,sBox,sCharge,sRelay,sDCAC,sSwitch,sTwist,sSwing,sHum,sPayoff],[1,0,0,0,0,0,1,0,0,1]);}
function sHook(t,a,b){const dark=t>A.out-.1&&t<A.click+.4;studio(t,{zoom:lerp(1.12,1.03,eIO(prog(t,a,b-a))),dim:dark?.55:0});photoHost(t,{x:770,y:760,sc:1.05,poses:[[0,'point'],[A.stops,'shrug']],exprs:[[0,'surprised'],[A.stops,'suspicious']]});
  fan(290,820,190,t,1,1);inAt(t,A.click-.1,p=>scaled(290,1180,p,()=>bigText(0,0,'CLICK!',130,C.gold,{stroke:'#0B0D1E'})));
  headline(t,t<A.stops-.2?'POWER CUT':'BUT THE FAN\nNEVER STOPPED?',t<A.stops-.2?.05:A.stops-.2,{y:270,size:94,col:t<A.stops-.2?C.red:C.navy});dust(t);}
function sBox(t,a,b){bgStudio('#E0F2FE','#93C5FD');inAt(t,a+.05,p=>scaled(540,860,p,()=>invBox(0,0,260,'READY')));inAt(t,a+.5,p=>scaled(540,1250,p,()=>battery(0,0,150,1)));
  hourglass(860,560,70,t);headline(t,'WAITING ALL DAY',a+.05,{y:300,col:'#0369A1',fg:'#fff',size:100});}
function sCharge(t,a,b){bgStudio('#DCFCE7','#86EFAC');ctx.fillStyle='#fff';rr(110,700,170,240,20);ctx.fill();ctx.font='46px Anton';ctx.fillStyle=C.navy;ctx.textAlign='center';ctx.fillText('MAINS',195,980);
  ctx.fillStyle='#334155';ctx.fillRect(160,760,20,60);ctx.fillRect(210,760,20,60);invBox(560,820,170,'230V');
  ctx.strokeStyle='#16A34A';ctx.lineWidth=10;ctx.setLineDash([20,14]);ctx.lineDashOffset=-t*60;ctx.beginPath();ctx.moveTo(280,820);ctx.lineTo(390,820);ctx.moveTo(560,940);ctx.lineTo(560,1080);ctx.stroke();ctx.setLineDash([]);
  battery(560,1230,140,clamp(prog(t,A.charges-.2,2.2))*.9+.1);
  inAt(t,A.watches-.2,p=>scaled(860,700,p,()=>{ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(0,0,90,0,7);ctx.fill();ctx.fillStyle=C.navy;ctx.beginPath();ctx.ellipse(0,0,62,34,0,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(0,0,24,0,7);ctx.fill();ctx.fillStyle=C.navy;ctx.beginPath();ctx.arc(0,0,12,0,7);ctx.fill();}));
  headline(t,'CHARGE + WATCH',a+.05,{y:300,col:'#15803D',size:100});}
function sRelay(t,a,b){bgDark();const fl=clamp(prog(t,A.flips-.1,.25));ctx.fillStyle='#B45309';rr(200,980,200,260,20);ctx.fill();ctx.strokeStyle='#F59E0B';ctx.lineWidth=8;for(let i=0;i<8;i++){ctx.beginPath();ctx.moveTo(200,1000+i*30);ctx.lineTo(400,1015+i*30);ctx.stroke();}
  label(300,1300,'COIL',{size:44,col:'#B45309',fg:'#fff'});
  ctx.save();ctx.translate(500,900);ctx.rotate(lerp(-.32,.32,fl));ctx.fillStyle='#CBD5E1';ctx.fillRect(0,-14,380,28);ctx.restore();ctx.fillStyle='#94A3B8';ctx.beginPath();ctx.arc(500,900,26,0,7);ctx.fill();
  label(880,720,'MAINS',{size:50,col:fl<.5?K.ok:'#475569',fg:'#fff'});label(880,1080,'BATTERY',{size:50,col:fl>.5?K.dc:'#475569',fg:'#fff'});
  inAt(t,A.drops-.2,p=>label(540,560,'VOLTAGE DROPS',{size:56,col:C.red,fg:'#fff',a:clamp(p)}));
  if(t>A.flips){shake(t,A.flips,.3,10);inAt(t,A.flips,p=>bigText(540,1380,'CLICK!',140,C.gold,{stroke:'#0B0D1E',sc:lerp(1.4,1,eOut(clamp(p)))}));}
  headline(t,'THE RELAY',a+.05,{y:300,col:C.gold,fg:C.navy,size:110});}
function sDCAC(t,a,b){bgDark();inAt(t,A.dc-.2,p=>{ctx.globalAlpha=clamp(p);label(540,560,'BATTERY = DC',{size:56,col:K.dc,fg:'#fff'});ctx.strokeStyle=K.dc;ctx.lineWidth=10;ctx.beginPath();ctx.moveTo(160,720);ctx.lineTo(920,720);ctx.stroke();ctx.globalAlpha=1;});
  inAt(t,A.ac-.2,p=>{ctx.globalAlpha=clamp(p);label(540,950,'FAN NEEDS AC',{size:56,col:K.ac,fg:C.navy});wave(160,1150,760,220,t,{cyc:3});ctx.globalAlpha=1;});
  inAt(t,A.fifty-.2,p=>label(540,1360,'50 TIMES A SECOND',{size:56,col:C.gold,fg:C.navy,a:clamp(p)}));headline(t,'DC vs AC',a+.05,{y:300,col:C.navy,fg:'#fff',size:110});}
function sSwitch(t,a,b){bgStudio('#FEF3C7','#FCD34D');battery(200,850,110,.9);
  for(let i=0;i<4;i++){const on=Math.floor(t*12+i)%2;inAt(t,A.switches-.2+i*.1,p=>scaled(440+(i%2)*120,780+Math.floor(i/2)*140,p,()=>chip(0,0,48,on?C.gold:'#475569',on?1:0)));}
  inAt(t,A.transformer-.2,p=>scaled(790,850,p,()=>{ctx.fillStyle='#475569';rr(-120,-130,240,260,16);ctx.fill();ctx.strokeStyle='#F59E0B';ctx.lineWidth=10;for(let i=0;i<5;i++){ctx.beginPath();ctx.moveTo(-90,-90+i*45);ctx.lineTo(-30,-80+i*45);ctx.moveTo(30,-90+i*45);ctx.lineTo(90,-80+i*45);ctx.stroke();}}));
  inAt(t,A.transformer+.2,p=>label(790,1060,'TRANSFORMER',{size:44,col:C.navy,a:clamp(p)}));
  inAt(t,A.thirty-1.2,p=>scaled(540,1300,p,()=>{label(-200,0,'12V',{size:70,col:K.dc,fg:'#fff'});bigText(0,0,'➜',80,C.navy,{});label(220,0,'230V',{size:70,col:K.ok,fg:'#fff'});}));
  headline(t,'THOUSANDS OF\nFLIPS A SECOND',a+.05,{y:280,col:'#B45309',fg:'#fff',size:92});}
function sTwist(t,a,b){studio(t,{zoom:1.05,dim:.1});photoHost(t,{x:760,y:770,sc:1.02,enter:a,poses:[[a,'point'],[A.twenty-.2,'shrug']],exprs:[[a,'suspicious'],[A.lose,'surprised'],[A.twenty,'smirk']]});
  inAt(t,A.twenty-.3,p=>scaled(300,900,p,()=>{stopwatch(0,0,150,.08,C.red,'');label(0,210,'20 MS',{size:72,col:C.red,fg:'#fff'});}));
  note(300,1150,'Home UPS spec: under 20 ms',{size:26});headline(t,t<A.lose-.2?'THE TWIST':'THE FAN DID\nLOSE POWER',t<A.lose-.2?a+.05:A.lose-.2,{y:280,col:C.red,size:96});}
function sSwing(t,a,b){bgDark();wave(100,800,880,260,0,{cyc:5,gap:[.4,.6]});ctx.fillStyle='rgba(239,68,68,.25)';ctx.fillRect(100+.4*880,640,.2*880,320);
  label(540,560,'ONE SWING = 20 MS',{size:54,col:C.red,fg:'#fff'});
  inAt(t,A.blades-.2,p=>{ctx.globalAlpha=clamp(p);fan(540,1240,160,t,1,1);ctx.globalAlpha=1;});
  inAt(t,A.blades+.4,p=>label(540,1400,'BLADES KEEP SPINNING',{size:52,col:C.gold,fg:C.navy,a:clamp(p)}));headline(t,'A BLINK? SHORTER.',a+.05,{y:300,col:K.ac,fg:C.navy,size:100});}
function sHum(t,a,b){bgStudio('#F1F5F9','#CBD5E1');inAt(t,a+.1,p=>{ctx.globalAlpha=clamp(p);wave(140,800,800,200,t,{cyc:3,col:K.ok});label(540,940,'SMOOTH SINE WAVE',{size:48,col:K.ok,fg:'#fff'});ctx.globalAlpha=1;});
  inAt(t,A.square-.3,p=>{ctx.globalAlpha=clamp(p);wave(140,1170,800,200,t,{sq:1,cyc:3,col:C.red});label(540,1330,'SQUARE WAVE = HUM',{size:48,col:C.red,fg:'#fff'});ctx.globalAlpha=1;});
  headline(t,'FAN HUMMING?',a+.05,{y:300,col:C.navy,size:110});}
function sPayoff(t,a,b){studio(t,{zoom:lerp(1.03,1.1,eIO(prog(t,a,b-a)))});photoHost(t,{x:540,y:740,sc:1.1,enter:a,poses:[[a,'explain'],[A.gone-1.4,'explainWide']],exprs:[[a,'happy'],[A.gone-1.4,'excited']]});
  if(t<A.gone-1.6)headline(t,'ONE CLICK.\n20 MILLISECONDS.',a+.05,{y:270,size:90,col:C.navy});else headline(t,'THE FAN NEVER\nKNEW',A.gone-1.6,{y:270,col:C.gold,fg:C.navy,size:96});dust(t,'rgba(255,220,140,.7)',40);}
