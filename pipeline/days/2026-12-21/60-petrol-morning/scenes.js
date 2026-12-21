// ---------- reel 60: fill petrol in the morning for more? (dispenser: underground tank, positive displacement meter, pulser, calculator, solenoid valve stops at preset; cold petrol denser but tank temp steady; ~0.1%/°C; check zero) ----------
const aw=(w,li,last=0)=>{let r=null;for(const x of WORDS)if(x[3]===li&&norm(x[0])===norm(w)){r=x[1];if(!last)return r;}if(r!==null)return r;console.error('anchor missing',w,li);return LS(li);};
const G='#16A34A',FUEL='#F59E0B';
function dispenser(x,y,s,disp,{valve=1}={}){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle='#F8FAFC';rr(-170,-330,340,660,30);ctx.fill();ctx.strokeStyle='#CBD5E1';ctx.lineWidth=6;ctx.stroke();
  ctx.fillStyle=C.red;rr(-170,-330,340,70,30);ctx.fill();ctx.fillStyle='#0B1220';rr(-130,-230,260,150,14);ctx.fill();
  ctx.fillStyle='#4ADE80';ctx.font='64px Anton';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(disp,0,-155);
  ctx.fillStyle='#334155';rr(150,-60,50,140,14);ctx.fill();ctx.strokeStyle='#111827';ctx.lineWidth=18;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(175,80);ctx.quadraticCurveTo(260,300,200,380);ctx.stroke();
  ctx.fillStyle='#94A3B8';rr(-140,350,280,30,10);ctx.fill();ctx.restore();}
function ground(y){ctx.fillStyle='#78350F';ctx.fillRect(0,y,W,H-y);for(let i=0;i<60;i++){ctx.fillStyle='rgba(0,0,0,.15)';ctx.beginPath();ctx.arc(rand(i)*W,y+20+rand(i+7)*(H-y),6+rand(i+3)*10,0,7);ctx.fill();}ctx.fillStyle='#4D7C0F';ctx.fillRect(0,y-16,W,22);}
function tank(x,y,w,h,lvl=.7){ctx.save();ctx.fillStyle='#CBD5E1';rr(x-w/2,y-h/2,w,h,h/2);ctx.fill();ctx.save();rr(x-w/2+10,y-h/2+10,w-20,h-20,h/2-10);ctx.clip();ctx.fillStyle=FUEL;ctx.fillRect(x-w/2,y+h/2-h*lvl,w,h);ctx.restore();ctx.restore();}
function thermo(x,y,h,v,col){ctx.save();ctx.fillStyle='#fff';rr(x-24,y-h,48,h,24);ctx.fill();ctx.beginPath();ctx.arc(x,y,38,0,7);ctx.fill();ctx.fillStyle=col;ctx.beginPath();ctx.arc(x,y,28,0,7);ctx.fill();rr(x-12,y-v*(h-30)-16,24,v*(h-30)+16,12);ctx.fill();ctx.restore();}
function beaker(x,y,dense,col,t){ctx.save();ctx.strokeStyle='#fff';ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(x-130,y-200);ctx.lineTo(x-130,y+160);ctx.quadraticCurveTo(x-130,y+190,x-100,y+190);ctx.lineTo(x+100,y+190);ctx.quadraticCurveTo(x+130,y+190,x+130,y+160);ctx.lineTo(x+130,y-200);ctx.stroke();
  ctx.fillStyle='rgba(245,158,11,.25)';ctx.fillRect(x-126,y-120,252,306);const n=dense;for(let i=0;i<n;i++){const px=x-110+rand(i)*220+Math.sin(t*3+i)*(n<30?6:2),py=y-100+rand(i+11)*270+Math.cos(t*3+i)*(n<30?6:2);ctx.fillStyle=col;ctx.beginPath();ctx.arc(px,py,9,0,7);ctx.fill();}
  ctx.fillStyle='#fff';ctx.font='34px Anton';ctx.textAlign='center';ctx.fillText('1 LITRE',x,y-140);ctx.restore();}
function buildScenes(){A={};
  A.six0=aw('six',0);A.more0=aw('more',0);A.half0=aw('half',0);
  A.stop1=aw('stop',1);A.exactly1=aw('exactly',1);
  A.tank2=aw('tank',2);A.ground2=aw('ground.',2);
  A.meter3=aw('meter',3);A.fixed3=aw('fixed',3);A.again3=aw('again.',3,1);
  A.pulses4=aw('pulses.',4);A.count4=aw('Count',4);A.litres4=aw('litres.',4);
  A.price5=aw('price.',5);A.snaps5=aw('snaps',5);
  A.forward6=aw('forward.',6);A.shrink6=aw('shrink,',6);A.packs6=aw('packs',6);
  A.twist=aw('twist.',7);A.air7=aw('air.',7);A.under7=aw('underground.',7);
  A.barely8=aw('barely',8);A.evening8=aw('evening.',8);
  A.ten9=aw('ten',9);A.one9=aw('one',9);
  A.whenever10=aw('whenever',10);A.zero10=aw('zero.',10);
  buildFromLines([sHook,sPump,sTank,sMeter,sPulses,sValve,sShrink,sTwist,sSteady,sMath,sPayoff],[1,0,0,0,0,0,0,1,0,0,1]);}
function sHook(t,a,b){bgStudio('#FEF3C7','#FDE68A');
  ctx.save();ctx.translate(250,700);ctx.fillStyle='#FB923C';ctx.beginPath();ctx.arc(0,60,140,Math.PI,0);ctx.fill();ctx.restore();
  inAt(t,A.six0-.1,p=>scaled(250,880,p,()=>label(0,0,'6:00 AM',{size:70,col:C.navy,fg:C.gold})));
  inAt(t,A.more0-.2,p=>scaled(280,1100,p,()=>bubble(0,0,440,130,'"COLD PETROL =\nMORE FUEL!"',{size:40})));
  photoHost(t,{x:820,y:820,sc:.8,poses:[[0,'explain'],[A.half0-.2,'shrug']],exprs:[[0,'suspicious'],[A.half0-.2,'smirk']]});
  inAt(t,A.half0-.1,p=>scaled(540,540,p,()=>label(0,0,'HALF RIGHT',{size:66,col:C.red,fg:'#fff'})));
  headline(t,'THE MORNING PETROL MYTH',.05,{y:280,size:82,col:C.orange,fg:'#fff'});}
function sPump(t,a,b){bgStudio('#E0F2FE','#BAE6FD');const v=Math.min(500,500*eOut(clamp(prog(t,a,b-a-.3))));dispenser(540,900,1.15,'₹'+v.toFixed(2));
  inAt(t,A.exactly1-.1,p=>scaled(540,1380,p,()=>label(0,0,'HOW DOES IT KNOW?',{size:56,col:C.navy,fg:'#fff'})));
  headline(t,'STOPS AT ₹500.00',a+.05,{y:300,col:C.blue,fg:'#fff',size:106});}
function sTank(t,a,b){bgStudio('#E0F2FE','#BAE6FD');ground(900);dispenser(760,700,.42,'₹0.00');tank(420,1220,560,240,.75);
  ctx.fillStyle='#64748B';ctx.fillRect(700,860,30,270);ctx.fillRect(600,1100,130,30);
  const f=clamp(prog(t,A.tank2-.2,b-A.tank2));for(let k=0;k<8;k++){const ph=(t*.9+k/8)%1;if(f<=0)break;ctx.fillStyle=FUEL;ctx.beginPath();ctx.arc(715,1110-ph*240,10,0,7);ctx.fill();}
  inAt(t,A.ground2-.2,p=>scaled(420,1400,p,()=>label(0,0,'UNDERGROUND TANK',{size:50,col:FUEL,fg:C.navy})));
  headline(t,'WHERE IT COMES FROM',a+.05,{y:300,col:C.navy,fg:'#fff',size:94});}
function sMeter(t,a,b){bgDark();const sp=t>A.meter3?t*3:0;ctx.save();ctx.translate(540,880);ctx.fillStyle='#334155';ctx.beginPath();ctx.arc(0,0,300,0,7);ctx.fill();
  for(let i=0;i<4;i++){const ang=sp+i*Math.PI/2,fill=(Math.sin(sp*2+i*1.6)+1)/2;ctx.save();ctx.rotate(ang);ctx.fillStyle='#0F172A';rr(60,-70,200,140,20);ctx.fill();ctx.save();rr(60,-70,200,140,20);ctx.clip();ctx.fillStyle=FUEL;ctx.fillRect(60,70-140*fill,200,140*fill);ctx.restore();ctx.restore();}
  ctx.fillStyle='#94A3B8';ctx.beginPath();ctx.arc(0,0,50,0,7);ctx.fill();ctx.restore();
  inAt(t,A.fixed3-.1,p=>scaled(540,1320,p,()=>label(0,0,'SAME SIZE, EVERY TIME',{size:50,col:FUEL,fg:C.navy})));
  headline(t,'THE METER',a+.05,{y:300,col:FUEL,fg:C.navy,size:130});}
function sPulses(t,a,b){bgDark();ctx.save();ctx.strokeStyle='#4ADE80';ctx.lineWidth=10;ctx.beginPath();const off=(t*260)%120;for(let x=-120;x<W+120;x+=120){const X=x-off;ctx.lineTo(X,820);ctx.lineTo(X,660);ctx.lineTo(X+60,660);ctx.lineTo(X+60,820);}ctx.stroke();ctx.restore();
  inAt(t,a,p=>scaled(540,560,p,()=>label(0,0,'⚡ PULSE PULSE PULSE',{size:50,col:'#4ADE80',fg:C.navy})));
  counter(540,1080,0,5.32,t,A.count4-.1,b-A.count4,v=>v.toFixed(2)+' L',150,'#fff',{stroke:C.navy});
  inAt(t,A.litres4-.1,p=>scaled(540,1290,p,()=>label(0,0,'PULSES → LITRES',{size:52,col:C.blue,fg:'#fff'})));
  headline(t,'COUNTING PULSES',a+.05,{y:300,col:'#4ADE80',fg:C.navy,size:110});}
function sValve(t,a,b){bgStudio('#DCFCE7','#BBF7D0');bigText(540,620,'5.32 L × ₹94',90,C.navy,{stroke:'#fff'});
  const shut=clamp(prog(t,A.snaps5-.1,.2));ctx.save();ctx.translate(540,1060);ctx.fillStyle='#64748B';ctx.fillRect(-400,-50,800,100);ctx.fillStyle=FUEL;ctx.fillRect(-400,-36,400,72);if(shut<1)ctx.fillRect(0,-36,400*(1-shut)+0,72);
  ctx.fillStyle=C.red;rr(-50,-170+shut*120,100,shut>0?140:60,14);ctx.fill();ctx.restore();
  inAt(t,A.price5-.2,p=>scaled(540,780,p,()=>label(0,0,'= ₹500.00',{size:70,col:G,fg:'#fff'})));
  inAt(t,A.snaps5,p=>{scaled(540,1250,p,()=>label(0,0,'SNAP! VALVE SHUT',{size:60,col:C.red,fg:'#fff'}))});
  note(540,480,'Illustrative price; rates differ by city',{size:26,col:'rgba(20,40,30,.7)'});
  headline(t,'THE CUT-OFF',a+.05,{y:300,col:G,fg:'#fff',size:120});}
function sShrink(t,a,b){bgDark();beaker(290,900,14,'#FBBF24',t);beaker(790,900,44,'#F59E0B',t);
  label(290,1170,'WARM',{size:44,col:C.red,fg:'#fff'});label(790,1170,'COLD',{size:44,col:C.blue,fg:'#fff'});
  inAt(t,A.packs6-.2,p=>scaled(790,620,p,()=>label(0,0,'MORE PACKED IN',{size:40,col:G,fg:'#fff'})));
  inAt(t,A.shrink6-.2,p=>scaled(540,1320,p,()=>label(0,0,'TRUE: COLD PETROL SHRINKS',{size:44,col:'#fff',fg:C.navy})));
  headline(t,'THE FORWARD\'S LOGIC',a+.05,{y:300,col:'#fff',fg:C.navy,size:100});}
function sTwist(t,a,b){studio(t,{zoom:1.05,dim:.15});photoHost(t,{x:820,y:780,sc:1.0,enter:a,poses:[[a,'point'],[A.under7-.3,'explain']],exprs:[[a,'suspicious'],[A.under7,'smirk']]});
  inAt(t,A.air7-.3,p=>scaled(290,700,p,()=>{ctx.fillStyle='#FB923C';ctx.beginPath();ctx.arc(0,0,80,0,7);ctx.fill();cross(0,0,90,p);}));
  inAt(t,A.under7-.3,p=>scaled(290,1000,p,()=>{ctx.fillStyle='#78350F';rr(-200,-110,400,220,20);ctx.fill();tank(0,10,280,130,.7);}));
  inAt(t,A.under7,p=>scaled(290,1200,p,()=>label(0,0,'DEEP UNDERGROUND',{size:40,col:FUEL,fg:C.navy})));
  headline(t,'THE TWIST',a+.05,{y:280,col:C.red,fg:'#fff',size:110});}
function sSteady(t,a,b){bgDark();const p=clamp(prog(t,a,b-a));
  const air=[.3,.45,.7,.9,.75,.5,.35,.3,.45,.7,.9,.75,.5],gr=air.map(()=>.42);
  lineChart(140,620,800,560,air,p,C.red,10);lineChart(140,620,800,560,gr,p,C.blue,12);
  label(260,1250,'AIR',{size:40,col:C.red,fg:'#fff'});label(560,1250,'UNDERGROUND TANK',{size:40,col:C.blue,fg:'#fff'});
  inAt(t,A.barely8-.1,p=>scaled(540,540,p,()=>label(0,0,'BARELY MOVES',{size:50,col:C.blue,fg:'#fff'})));
  headline(t,'MORNING vs EVENING',a+.05,{y:300,col:C.blue,fg:'#fff',size:100});}

function sMath(t,a,b){bgStudio('#FEF3C7','#FDE68A');thermo(220,1150,560,clamp(.7-prog(t,A.ten9-.2,.8)*.4),C.blue);
  inAt(t,A.ten9-.1,p=>scaled(650,640,p,()=>label(0,0,'EVEN 10°C COLDER',{size:52,col:C.blue,fg:'#fff'})));
  inAt(t,A.one9-.3,p=>scaled(650,920,p,()=>bigText(0,0,'< 1% MORE',130,C.orange,{stroke:'#fff'})));
  inAt(t,A.one9+.2,p=>scaled(650,1150,p,()=>label(0,0,'₹500 → UNDER ₹5 EXTRA',{size:46,col:C.navy,fg:'#fff'})));
  note(540,480,'Petrol expands ~0.1% per °C (OpenStax). Underground tank temp stays steady (Consumer Reports test).',{size:24,col:'rgba(60,40,10,.75)'});
  headline(t,'DO THE MATHS',a+.05,{y:300,col:C.orange,fg:'#fff',size:120});}
function sPayoff(t,a,b){bgStudio('#E2E8F0','#CBD5E1');photoHost(t,{x:820,y:800,sc:1.0,enter:a,poses:[[a,'explain'],[A.zero10-.4,'point']],exprs:[[a,'happy'],[A.zero10-.2,'serious']]});
  dispenser(300,880,.75,'₹0.00');inAt(t,A.zero10-.3,p=>{tick(420,640,46,p);});
  inAt(t,A.whenever10-.1,p=>scaled(300,1260,p,()=>label(0,0,'ANY TIME IS FINE',{size:40,col:G,fg:'#fff'})));
  inAt(t,A.zero10-.3,p=>scaled(300,520,p,()=>label(0,0,'CHECK: 0.00',{size:50,col:C.red,fg:'#fff'})));
  headline(t,'THE REAL TIP',a+.05,{y:280,col:C.navy,fg:'#fff',size:116});}
