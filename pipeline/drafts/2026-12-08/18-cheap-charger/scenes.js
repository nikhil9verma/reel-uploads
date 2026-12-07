// ---------- reel 18: ₹200 charger vs ₹2,000 charger (generic, no brands) ----------
const G={pcb:'#14532D',pcbC:'#365314',hv:'rgba(239,68,68,.28)',lv:'rgba(34,197,94,.28)',cu:'#D4A04C'};
function charger(x,y,s,{col='#F8FAFC',tag='',cheap=0}={}){ctx.save();ctx.translate(x,y);ctx.fillStyle='#9CA3AF';ctx.fillRect(-s*.22,-s*.75,s*.1,s*.28);ctx.fillRect(s*.12,-s*.75,s*.1,s*.28);
  ctx.shadowColor='rgba(0,0,0,.3)';ctx.shadowBlur=30;ctx.fillStyle=col;rr(-s*.45,-s*.5,s*.9,s,s*.12);ctx.fill();ctx.shadowBlur=0;
  ctx.fillStyle='#111827';rr(-s*.16,s*.34,s*.32,s*.1,s*.03);ctx.fill();if(cheap){ctx.fillStyle='rgba(0,0,0,.08)';ctx.fillRect(-s*.45,-s*.05,s*.9,s*.03);}
  if(tag)label(0,s*.72,tag,{size:s*.2,col:cheap?C.red:'#16A34A',fg:'#fff'});ctx.restore();}
function coil(x,y,w,h,hot=0,t=0){ctx.save();ctx.translate(x,y);if(hot){ctx.shadowColor='#F97316';ctx.shadowBlur=60*hot;}ctx.fillStyle=hot?`rgb(${150+hot*100},${90-hot*40},40)`:'#374151';rr(-w/2,-h/2,w,h,8);ctx.fill();ctx.shadowBlur=0;
  ctx.fillStyle=G.cu;for(let i=0;i<5;i++)ctx.fillRect(-w*.4,-h*.4+i*h*.18,w*.8,h*.08);
  if(hot)for(let i=0;i<3;i++){ctx.strokeStyle=`rgba(249,115,22,${.6*hot})`;ctx.lineWidth=5;ctx.beginPath();for(let k=0;k<12;k++){const yy=-h/2-10-k*8,xx=(i-1)*w*.3+Math.sin(k*.9+t*8+i)*8;k?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy);}ctx.stroke();}ctx.restore();}
function cap(x,y,s){ctx.save();ctx.translate(x,y);ctx.fillStyle='#1E3A8A';rr(-s*.3,-s*.5,s*.6,s,s*.12);ctx.fill();ctx.fillStyle='#93C5FD';ctx.fillRect(-s*.3,-s*.5,s*.12,s);ctx.restore();}
function fuse(x,y,s,missing=0){ctx.save();ctx.translate(x,y);if(missing){ctx.strokeStyle='rgba(255,255,255,.5)';ctx.setLineDash([8,8]);ctx.lineWidth=4;rr(-s*.5,-s*.2,s,s*.4,s*.1);ctx.stroke();}
  else{ctx.fillStyle='#E5E7EB';rr(-s*.5,-s*.2,s,s*.4,s*.1);ctx.fill();ctx.strokeStyle='#64748B';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-s*.4,0);ctx.lineTo(s*.4,0);ctx.stroke();}ctx.restore();}
// PCB: left = 230V side, right = low-voltage side, gap = isolation slot in the middle
function board(x,y,w,h,{gap=1,fuseOn=1,fuseMiss=0,caps=1,tr=1,hot=0,t=0,zones=0}={}){ctx.save();ctx.translate(x,y);ctx.fillStyle=G.pcb;rr(-w/2,-h/2,w,h,20);ctx.fill();
  if(zones){ctx.globalAlpha=zones;ctx.fillStyle=G.hv;ctx.fillRect(-w/2,-h/2,w/2,h);ctx.fillStyle=G.lv;ctx.fillRect(0,-h/2,w/2,h);ctx.globalAlpha=1;}
  ctx.strokeStyle='rgba(212,160,76,.5)';ctx.lineWidth=5;for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(-w*.45,-h*.35+i*h*.22);ctx.lineTo(-w*.1,-h*.35+i*h*.22);ctx.moveTo(w*.1,-h*.3+i*h*.2);ctx.lineTo(w*.45,-h*.3+i*h*.2);ctx.stroke();}
  const gw=Math.max(4,w*.12*gap);ctx.fillStyle='#0B0D1E';ctx.fillRect(-gw/2,-h/2+10,gw,h-20);
  if(tr)coil(0,0,tr*w*.34,tr*h*.32,hot,t);if(fuseOn)fuse(-w*.3,-h*.32,w*.16,fuseMiss);if(caps){cap(-w*.32,h*.08,h*.22);cap(-w*.32,h*.3,h*.16);cap(w*.3,h*.25,h*.16);}
  ctx.fillStyle='#9CA3AF';rr(w*.32,-h*.12,w*.14,h*.2,6);ctx.fill();ctx.restore();}
function bolt(x,y,s,a=1,col=C.gold){if(a<=0)return;ctx.save();ctx.globalAlpha=a;ctx.translate(x,y);ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(s*.1,-s*.5);ctx.lineTo(-s*.3,s*.08);ctx.lineTo(0,s*.08);ctx.lineTo(-s*.1,s*.5);ctx.lineTo(s*.3,-s*.08);ctx.lineTo(0,-s*.08);ctx.closePath();ctx.fill();ctx.restore();}
function buildScenes(){A={};
  A.two=at('two');A.thousand=at('thousand');A.inside=at('inside');A.job=at('job');A.thirty=at('thirty');A.safe=at('safe');
  A.transformer=at('transformer');A.fuse=at('fuse');A.filters=at('filters');A.gap=at('gap');A.dangerous=at('dangerous');A.touch=at('touch');
  A.barely=at('barely');A.skip=at('skip');A.tiny=at('tiny');A.hot=at('hot');A.twist=at('twist');A.fails=at('fails');A.hand=at('hand');
  A.talk=at('talk');A.asks=at('asks');A.bis=at('BIS');A.number=at('number');A.app=at('app');A.brand=at('brand');A.keeps=at('keeps');
  buildFromLines([sHook,sJob,sGood,sGap,sCheap,sSkip,sTwist,sTalk,sBis,sPayoff],[1,0,0,0,0,0,1,0,0,1]);}
function sHook(t,a,b){studio(t,{zoom:lerp(1.12,1.03,eIO(prog(t,a,b-a)))});photoHost(t,{x:800,y:770,sc:1.0,poses:[[0,'point'],[A.inside-.3,'explain']],exprs:[[0,'suspicious'],[A.thousand,'excited']]});
  inAt(t,.15,p=>scaled(220,720,p,()=>charger(0,0,280,{tag:'₹200',cheap:1})));inAt(t,A.thousand-.4,p=>scaled(220,1160,p,()=>charger(0,0,280,{col:'#1F2937',tag:'₹2,000'})));
  headline(t,A.inside>t?'₹200 VS ₹2,000':"LET'S LOOK INSIDE",.05,{y:260,size:100,col:C.navy});dust(t);}
function sJob(t,a,b){bgDark();ctx.save();ctx.fillStyle='#E5E7EB';rr(80,760,240,300,30);ctx.fill();ctx.fillStyle='#374151';ctx.beginPath();ctx.arc(160,880,22,0,7);ctx.arc(240,880,22,0,7);ctx.fill();ctx.fillRect(185,960,30,50);ctx.restore();
  inAt(t,A.thirty-.3,p=>{label(200,700,'230 V',{size:60,col:C.red,a:clamp(p)});bolt(200,1140,110,clamp(p),C.red);});
  charger(540,920,220,{});phone(880,920,300,{});
  const q=prog(t,A.thirty,1.2);if(q>0){ctx.save();ctx.strokeStyle=C.gold;ctx.lineWidth=10;ctx.setLineDash([24,18]);ctx.lineDashOffset=-t*120;ctx.beginPath();ctx.moveTo(330,910);ctx.lineTo(420,910);ctx.moveTo(660,910);ctx.lineTo(760,910);ctx.stroke();ctx.restore();}
  inAt(t,A.safe-.3,p=>label(880,1220,'~5 V',{size:60,col:'#22C55E',fg:'#fff',a:clamp(p)}));
  headline(t,'ONE JOB',a+.05,{y:300,col:C.gold,size:120});}
function sGood(t,a,b){bgStudio('#DCFCE7','#86EFAC');board(540,950,820,560,{tr:t>A.transformer-.3?1:0,fuseOn:t>A.fuse-.3?1:0,caps:t>A.filters-.3?1:0});
  inAt(t,A.transformer-.3,p=>label(540,620,'TRANSFORMER',{size:46,col:C.navy,a:clamp(p)}));inAt(t,A.fuse-.3,p=>label(250,1290,'FUSE',{size:46,col:C.navy,a:clamp(p)}));
  inAt(t,A.filters-.3,p=>label(600,1290,'FILTERS',{size:46,col:C.navy,a:clamp(p)}));headline(t,'INSIDE A GOOD ONE',a+.05,{y:300,col:'#16A34A',fg:'#fff',size:100});}
function sGap(t,a,b){bgDark();const z=clamp(prog(t,A.dangerous-.4,.6));board(540,960,820,560,{zones:z,tr:0});
  const pulse=.6+.4*Math.sin(t*6);ctx.save();ctx.strokeStyle=`rgba(255,200,61,${pulse})`;ctx.lineWidth=8;ctx.strokeRect(540-60,690,120,540);ctx.restore();
  inAt(t,A.gap-.3,p=>label(540,620,'THE GAP',{size:56,col:C.gold,fg:C.navy,a:clamp(p)}));
  inAt(t,A.dangerous-.3,p=>label(330,1320,'230 V SIDE',{size:44,col:C.red,a:clamp(p)}));inAt(t,A.touch-.4,p=>label(760,1320,'SIDE YOU TOUCH',{size:44,col:'#16A34A',fg:'#fff',a:clamp(p)}));
  headline(t,'THE MOST IMPORTANT PART',a+.05,{y:300,col:C.gold,size:84});}
function sCheap(t,a,b){bgStudio('#FEE2E2','#FCA5A5');const g=lerp(1,.05,eIO(prog(t,A.barely-.8,1)));board(540,960,820,560,{gap:g,zones:1,tr:.6,caps:0});
  inAt(t,A.barely-.1,p=>{shake(t,A.barely-.1,.4,8);label(540,1320,'BARELY THERE',{size:64,col:C.red,a:clamp(p)});});
  headline(t,'INSIDE A CHEAP FAKE',a+.05,{y:300,col:C.red,size:100});}
function sSkip(t,a,b){bgDark();const h=clamp(prog(t,A.hot-.6,.8));board(540,960,820,560,{gap:.1,fuseMiss:1,caps:0,tr:.55,hot:h,t});
  inAt(t,A.skip-.1,p=>{cross(294,780,44,p);label(294,700,'NO FUSE',{size:44,col:C.red,a:clamp(p)});});
  inAt(t,A.tiny-.1,p=>label(540,1320,'TINY TRANSFORMER',{size:48,col:'#fff',fg:C.navy,a:clamp(p)}));inAt(t,A.hot-.2,p=>label(800,700,'RUNS HOT',{size:48,col:'#F97316',fg:'#fff',a:clamp(p)}));
  headline(t,'CORNERS CUT',a+.05,{y:300,col:'#F97316',fg:'#fff',size:116});}
function sTwist(t,a,b){studio(t,{zoom:1.05,dim:.15});photoHost(t,{x:800,y:770,sc:1.0,enter:a,poses:[[a,'point'],[A.fails,'shock']],exprs:[[a,'suspicious'],[A.fails,'surprised']]});
  charger(220,640,170,{cheap:1});ctx.save();ctx.strokeStyle='#E5E7EB';ctx.lineWidth=14;ctx.beginPath();ctx.moveTo(220,740);ctx.bezierCurveTo(220,960,420,900,330,1180);ctx.stroke();ctx.restore();phone(330,1250,200,{});
  const q=prog(t,A.fails,1.2);if(q>0&&q<1){const u=q,bx=Math.pow(1-u,3)*220+3*Math.pow(1-u,2)*u*220+3*(1-u)*u*u*420+u*u*u*330,by=Math.pow(1-u,3)*740+3*Math.pow(1-u,2)*u*960+3*(1-u)*u*u*900+u*u*u*1180;bolt(bx,by,90,1,C.red);}
  inAt(t,A.hand-.2,p=>label(330,1390,'WALL VOLTAGE',{size:44,col:C.red,a:clamp(p)}));headline(t,'THE TWIST',a+.05,{y:290,col:C.red,size:110});}
function sTalk(t,a,b){bgStudio('#E0F2FE','#7DD3FC');charger(260,1000,240,{col:'#1F2937'});phone(800,1000,380,{});
  inAt(t,A.talk-.2,p=>bubble(760,640,520,150,'CAN I GET MORE?',{size:52,a:clamp(p)}));inAt(t,A.asks-.2,p=>bubble(330,1320,520,150,'OK, BOOSTING!',{size:52,col:'#16A34A',fg:'#fff',tail:-1,a:clamp(p)}));
  const q=prog(t,A.asks,1);if(q>0){ctx.save();ctx.strokeStyle=C.gold;ctx.lineWidth=10;ctx.setLineDash([24,18]);ctx.lineDashOffset=-t*200;ctx.beginPath();ctx.moveTo(400,1000);ctx.lineTo(680,1000);ctx.stroke();ctx.restore();}
  headline(t,'THEY TALK',a+.05,{y:300,col:'#0EA5E9',fg:'#fff',size:116});}
function sBis(t,a,b){bgStudio('#FFF7ED','#FDBA74');charger(330,950,320,{});
  inAt(t,A.bis-.2,p=>scaled(330,950,p,()=>{ctx.fillStyle='#fff';rr(-130,-60,260,120,10);ctx.fill();ctx.strokeStyle=C.navy;ctx.lineWidth=4;rr(-130,-60,260,120,10);ctx.stroke();
    ctx.fillStyle=C.navy;ctx.font='40px Anton';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('IS 13252',0,-20);ctx.font='34px Anton';ctx.fillStyle=C.red;ctx.fillText('R-XXXXXXXX',0,28);}));
  inAt(t,A.app-.6,p=>scaled(800,980,p,()=>{phone(0,0,400,{screen:'#F8FAFC'});label(0,-80,'BIS CARE',{size:40,col:C.navy});}));inAt(t,A.app-.1,p=>tick(800,1060,60,p));
  note(540,1380,'Look for the R- registration number, then verify it',{size:26});headline(t,'CHECK THE R NUMBER',a+.05,{y:300,col:C.navy,size:100});}
function sPayoff(t,a,b){studio(t,{zoom:lerp(1.03,1.1,eIO(prog(t,a,b-a)))});photoHost(t,{x:800,y:760,sc:1.05,enter:a,poses:[[a,'explain'],[A.keeps-.4,'explainWide']],exprs:[[a,'happy'],[A.keeps-.4,'excited']]});
  inAt(t,a+.1,p=>scaled(270,960,p,()=>charger(0,0,240,{col:'#1F2937'})));inAt(t,A.keeps-.2,p=>tick(270,720,60,p));
  if(t<A.keeps-.3)headline(t,'NOT JUST THE BRAND',A.brand-.3,{y:270,size:92,col:C.navy});else headline(t,'PAY FOR THE GAP',A.keeps-.3,{y:270,size:100,col:'#16A34A',fg:'#fff'});dust(t,'rgba(255,220,140,.7)',40);}
