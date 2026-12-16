// ---------- reel 45: why WiFi dies in one room (bands, walls, water, the microwave twist) ----------
const K={g24:'#22C55E',g5:'#A855F7',brick:'#B45309',brickD:'#7C2D12',mortar:'#E7E5E4',steel:'#475569',water:'#3B82F6',router:'#0F172A',led:'#22D3EE',ok:'#22C55E',bad:'#EF4444',floorC:'#F5F5F4'};
const aw=(w,li,last=0)=>{let r=null;for(const x of WORDS)if(x[3]===li&&norm(x[0])===norm(w)){r=x[1];if(!last)return r;}if(r!==null)return r;console.error('anchor missing',w,li);return LS(li);};
function router(x,y,s,t){ctx.save();ctx.translate(x,y);ctx.fillStyle=K.router;ctx.shadowColor='rgba(0,0,0,.35)';ctx.shadowBlur=20;rr(-s/2,-s*.18,s,s*.3,s*.06);ctx.fill();ctx.shadowBlur=0;
  ctx.strokeStyle=K.router;ctx.lineWidth=s*.05;ctx.lineCap='round';[-.35,.35].forEach(px=>{ctx.beginPath();ctx.moveTo(s*px,-s*.16);ctx.lineTo(s*px*1.15,-s*.6);ctx.stroke();});
  for(let i=0;i<4;i++){ctx.fillStyle=(Math.floor(t*4+i)%3)?K.led:'#164E63';ctx.beginPath();ctx.arc(-s*.24+i*s*.16,0,s*.03,0,7);ctx.fill();}ctx.restore();}
function arcs(x,y,t,col,{n=4,r0=60,gap=70,a0=-Math.PI*.8,a1=-Math.PI*.2,fade=1,lw=10}={}){ctx.save();ctx.strokeStyle=col;ctx.lineWidth=lw;ctx.lineCap='round';for(let i=0;i<n;i++){const ph=(t*.8+i/n)%1;ctx.globalAlpha=fade*(1-ph);ctx.beginPath();ctx.arc(x,y,r0+ph*gap*n,a0,a1);ctx.stroke();}ctx.restore();}
function wave(x0,x1,y,amp,len,t,col,lw=8,decay=null){ctx.save();ctx.strokeStyle=col;ctx.lineWidth=lw;ctx.lineCap='round';ctx.beginPath();for(let x=x0;x<=x1;x+=4){let A2=amp;if(decay)A2=amp*decay(x);const yy=y+Math.sin((x-t*300)/len*Math.PI*2)*A2;x===x0?ctx.moveTo(x,yy):ctx.lineTo(x,yy);}ctx.stroke();ctx.restore();}
function brickWall(x,y,w,h,{rods=0}={}){ctx.save();ctx.fillStyle=K.mortar;ctx.fillRect(x,y,w,h);const bh=36,bw=w>120?90:w;for(let r=0;r*bh<h;r++)for(let c=-1;c*bw<w;c++){const bx=x+c*bw+(r%2?bw/2:0);ctx.fillStyle=(r+c)%3?K.brick:K.brickD;ctx.fillRect(Math.max(x,bx+3),y+r*bh+3,Math.min(bw-6,x+w-Math.max(x,bx+3)),bh-6);}
  if(rods){ctx.strokeStyle=K.steel;ctx.lineWidth=8;for(let i=1;i<4;i++){ctx.beginPath();ctx.moveTo(x+i*w/4,y);ctx.lineTo(x+i*w/4,y+h);ctx.stroke();}}ctx.restore();}
function bars(x,y,s,lvl,col=C.navy){ctx.save();ctx.translate(x,y);for(let i=0;i<4;i++){ctx.fillStyle=i<lvl?col:'rgba(15,27,45,.18)';rr(i*s*.3,-s*(.3+i*.23),s*.22,s*(.3+i*.23),s*.04);ctx.fill();}ctx.restore();}
function spinner(x,y,r,t,col='#fff'){ctx.save();ctx.translate(x,y);for(let i=0;i<10;i++){ctx.globalAlpha=((i+Math.floor(t*12))%10)/10;ctx.fillStyle=col;ctx.beginPath();ctx.arc(Math.cos(i/10*7)*r,Math.sin(i/10*7)*r,r*.14,0,7);ctx.fill();}ctx.restore();}
function microwave(x,y,s,t,on=1){ctx.save();ctx.translate(x,y);ctx.fillStyle='#E5E7EB';ctx.shadowColor='rgba(0,0,0,.3)';ctx.shadowBlur=20;rr(-s/2,-s*.32,s,s*.64,s*.05);ctx.fill();ctx.shadowBlur=0;
  ctx.fillStyle=on?'#FDE68A':'#1F2937';rr(-s*.44,-s*.25,s*.64,s*.5,s*.03);ctx.fill();if(on){ctx.fillStyle='rgba(251,146,60,.5)';ctx.beginPath();ctx.ellipse(-s*.12,s*.12,s*.22,s*.05,0,0,7);ctx.fill();}
  ctx.fillStyle='#111827';rr(s*.26,-s*.25,s*.18,s*.12,s*.02);ctx.fill();ctx.fillStyle='#22C55E';ctx.font=`${s*.07}px Anton`;ctx.textAlign='center';ctx.fillText(on?'0:'+String(59-Math.floor(t)%60).padStart(2,'0'):'',s*.35,-s*.16);
  for(let i=0;i<3;i++){ctx.fillStyle='#9CA3AF';ctx.beginPath();ctx.arc(s*.35,-s*.02+i*s*.08,s*.025,0,7);ctx.fill();}ctx.restore();}
function phoneBuf(x,y,s,t,{buffering=1,bars:b=4}={}){ctx.save();phone(x,y,s);ctx.restore();ctx.save();ctx.translate(x,y);ctx.fillStyle=buffering?'rgba(15,23,42,.92)':'rgba(15,23,42,.6)';rr(-s*.23,-s*.45,s*.46,s*.9,s*.05);ctx.fill();if(buffering)spinner(0,0,s*.12,t);else{ctx.fillStyle=K.ok;ctx.beginPath();ctx.moveTo(-s*.08,-s*.12);ctx.lineTo(s*.12,0);ctx.lineTo(-s*.08,s*.12);ctx.closePath();ctx.fill();}ctx.restore();bars(x-s*.18,y-s*.3,s*.2,b,'#fff');}
function buildScenes(){A={};
  A.hall=aw('hall',0);A.bedroom0=aw('bedroom',0);A.buffering=aw('buffering',0);
  A.radio=aw('radio',1);A.two1=aw('two',1,1);A.five1=aw('five',1);
  A.fast=aw('fast',2);A.wall2=aw('wall',2);
  A.slower=aw('slower',3);A.farther=aw('farther',3);A.through3=aw('through',3);
  A.thick=aw('thick',4);A.steel=aw('steel',4);A.eats=aw('eats',4);
  A.water=aw('water',5);A.bathroom=aw('bathroom',5);A.hurts=aw('hurts',5);
  A.twist=aw('twist',6);A.microwave6=aw('microwave',6);A.same=aw('same',6);A.wifi6=aw('wifi',6);
  A.running=aw('running',7);A.stutter=aw('stutter',7);
  A.lift=aw('lift',8);A.middle=aw('middle',8);A.kitchen=aw('kitchen',8);
  A.never=aw('never',9);A.walls9=aw('walls',9);
  buildFromLines([sHook,sBands,sFive,sTwo4,sWalls,sWater,sTwist,sMicro,sTips,sPayoff],[1,0,0,0,0,0,1,0,0,1]);}
function sHook(t,a,b){bgStudio('#E0E7FF','#C7D2FE');brickWall(330,520,40,880);
  phoneBuf(180,900,260,t,{buffering:0,bars:4});phoneBuf(470,1050,260,t,{buffering:t>A.bedroom0,bars:t>A.bedroom0?1:4});
  photoHost(t,{x:850,y:770,sc:.8,poses:[[0,'point'],[A.buffering-.3,'shrug']],exprs:[[0,'happy'],[A.bedroom0,'surprised']]});
  inAt(t,A.hall-.1,p=>scaled(180,620,p,()=>label(0,0,'HALL',{size:50,col:K.ok,fg:'#fff'})));
  inAt(t,A.bedroom0-.1,p=>scaled(470,770,p,()=>label(0,0,'BEDROOM',{size:50,col:K.bad,fg:'#fff'})));
  inAt(t,A.buffering-.1,p=>scaled(330,1360,p,()=>bigText(0,0,'BUFFERING...',80,K.bad,{stroke:'#fff'})));
  headline(t,'ONE WALL AWAY',.05,{y:280,size:110,col:C.navy});}
function sBands(t,a,b){bgDark();router(540,1150,320,t);
  const p24=clamp(prog(t,A.two1-.2,.4)),p5=clamp(prog(t,A.five1-.2,.4));
  if(p24>0)arcs(540,1080,t,K.g24,{fade:p24,a0:-Math.PI*.95,a1:-Math.PI*.6,gap:80});if(p5>0)arcs(540,1080,t,K.g5,{fade:p5,a0:-Math.PI*.4,a1:-Math.PI*.05,gap:60});
  inAt(t,A.radio-.1,p=>scaled(540,580,p,()=>bigText(0,0,'WIFI = RADIO',100,C.gold,{stroke:C.navy})));
  inAt(t,A.two1-.1,p=>scaled(250,760,p,()=>label(0,0,'2.4 GHz',{size:64,col:K.g24,fg:C.navy})));
  inAt(t,A.five1-.1,p=>scaled(830,760,p,()=>label(0,0,'5 GHz',{size:64,col:K.g5,fg:'#fff'})));
  inAt(t,a+.3,p=>scaled(540,1360,p,()=>label(0,0,'TWO BANDS, ONE ROUTER',{size:40,col:'#fff',fg:C.navy})));
  headline(t,'TWO LANES',a+.05,{y:300,col:C.gold,fg:C.navy,size:116});}
function sFive(t,a,b){bgStudio('#F5F3FF','#DDD6FE');router(140,980,150,t);[420,720].forEach(x=>brickWall(x,640,60,700));
  wave(220,1040,980,70,70,t,K.g5,9,x=>x<420?1:x<720?.4:.12);
  inAt(t,A.fast-.1,p=>scaled(540,560,p,()=>label(0,0,'5 GHz = FAST LANE',{size:54,col:K.g5,fg:'#fff'})));
  inAt(t,A.wall2-.2,p=>{scaled(560,1420,p,()=>label(0,0,'WEAKER AFTER EVERY WALL',{size:40,col:K.bad,fg:'#fff'}));});
  bars(920,1250,150,t>A.wall2?1:3,K.g5);
  headline(t,'FAST BUT FRAGILE',a+.05,{y:300,col:K.g5,fg:'#fff',size:100});}
function sTwo4(t,a,b){bgStudio('#F0FDF4','#BBF7D0');router(140,980,150,t);[420,720].forEach(x=>brickWall(x,640,60,700));
  wave(220,1040,980,90,150,t,K.g24,11,x=>x<420?1:x<720?.75:.55);
  inAt(t,A.slower-.1,p=>scaled(540,560,p,()=>label(0,0,'2.4 GHz = SLOWER',{size:54,col:K.g24,fg:C.navy})));
  inAt(t,A.farther-.1,p=>scaled(560,1420,p,()=>label(0,0,'GOES FARTHER, PUSHES THROUGH',{size:38,col:C.navy,fg:'#fff'})));
  bars(920,1250,150,3,'#15803D');
  headline(t,'SLOW BUT STRONG',a+.05,{y:300,col:'#15803D',fg:'#fff',size:100});}
function sWalls(t,a,b){bgDark();brickWall(340,560,400,820,{rods:t>A.steel-.1});
  const e=clamp(prog(t,A.eats-.2,.8));wave(40,340,970,80,90,t,C.gold,10);wave(740,1040,970,80*(1-e*.75),90,t,C.gold,10);
  inAt(t,A.thick-.1,p=>scaled(540,500,p,()=>label(0,0,'THICK BRICK + CONCRETE',{size:46,col:K.brick,fg:'#fff'})));
  inAt(t,A.steel-.1,p=>scaled(540,1260,p,()=>label(0,0,'STEEL RODS INSIDE',{size:44,col:K.steel,fg:'#fff'})));
  inAt(t,A.eats-.1,p=>scaled(540,1420,p,()=>bigText(0,0,'EATS SIGNAL',84,K.bad,{stroke:'#fff'})));
  headline(t,'INDIAN WALLS',a+.05,{y:300,col:K.brick,fg:'#fff',size:112});}
function sWater(t,a,b){bgStudio('#E0F2FE','#7DD3FC');router(140,980,150,t);ctx.fillStyle='rgba(255,255,255,.6)';rr(380,640,320,700,20);ctx.fill();
  ctx.fillStyle=K.water;ctx.globalAlpha=.85;rr(430,1040,220,260,20);ctx.fill();ctx.globalAlpha=1;ctx.fillStyle='#fff';ctx.font='34px Anton';ctx.textAlign='center';ctx.fillText('WATER',540,1180);
  ctx.fillStyle='#94A3B8';rr(480,720,120,40,10);ctx.fill();for(let i=0;i<6;i++){const ph=(t*2+i/6)%1;ctx.fillStyle='rgba(59,130,246,.8)';ctx.beginPath();ctx.arc(500+i*16,770+ph*250,5,0,7);ctx.fill();}
  wave(220,1040,880,70,110,t,C.gold,10,x=>x<380?1:x<700?lerp(1,.3,(x-380)/320):.3);
  inAt(t,A.bathroom-.1,p=>scaled(540,580,p,()=>label(0,0,'BATHROOM IN BETWEEN',{size:48,col:C.navy,fg:'#fff'})));
  inAt(t,A.water-.1,p=>scaled(860,1100,p,()=>label(0,0,'WATER ABSORBS IT',{size:34,col:K.water,fg:'#fff'})));
  bars(860,1300,130,t>A.hurts-.2?1:3,C.navy);
  headline(t,'WATER BLOCKS TOO',a+.05,{y:300,col:K.water,fg:'#fff',size:100});}
function sTwist(t,a,b){studio(t,{zoom:1.05,dim:.15});photoHost(t,{x:810,y:780,sc:1.0,enter:a,poses:[[a,'point'],[A.same-.3,'explain']],exprs:[[a,'suspicious'],[A.microwave6,'surprised'],[A.wifi6,'smirk']]});
  inAt(t,A.microwave6-.1,p=>scaled(290,820,p,()=>label(0,0,'MICROWAVE: 2.45 GHz',{size:44,col:C.orange,fg:'#fff'})));
  inAt(t,A.wifi6-.2,p=>scaled(290,940,p,()=>label(0,0,'WIFI: 2.4 GHz',{size:50,col:K.g24,fg:C.navy})));
  inAt(t,A.wifi6+.2,p=>scaled(290,1080,p,()=>bigText(0,0,'NEIGHBOURS!',80,C.red,{stroke:'#fff'})));
  headline(t,'THE TWIST',a+.05,{y:280,col:C.red,fg:'#fff',size:110});}
function sMicro(t,a,b){bgStudio('#FFF7ED','#FED7AA');microwave(300,1000,380,t,t>A.running-.2);router(760,1060,240,t);
  if(t>A.running){for(let i=0;i<8;i++){const ph=(t*2+i/8)%1;ctx.strokeStyle=`rgba(249,115,22,${1-ph})`;ctx.lineWidth=5;ctx.beginPath();ctx.arc(490+ph*160,960+Math.sin(i)*60,10+ph*20,0,7);ctx.stroke();}}
  phoneBuf(760,700,200,t,{buffering:t>A.stutter-.3,bars:t>A.stutter-.3?1:4});
  inAt(t,A.running-.1,p=>scaled(300,640,p,()=>label(0,0,'MICROWAVE ON',{size:46,col:C.orange,fg:'#fff'})));
  inAt(t,A.stutter-.1,p=>scaled(540,1330,p,()=>bigText(0,0,'WIFI STUTTERS',84,K.bad,{stroke:'#fff'})));
  note(540,1415,'Mostly 2.4 GHz, and only close to a running microwave',{size:26,col:'rgba(15,27,45,.8)'});
  headline(t,'KITCHEN CHAOS',a+.05,{y:300,col:C.orange,fg:'#fff',size:108});}
function sTips(t,a,b){bgStudio('#ECFEFF','#A5F3FC');ctx.fillStyle=K.floorC;rr(90,560,900,760,20);ctx.fill();ctx.strokeStyle=C.navy;ctx.lineWidth=12;ctx.strokeRect(90,560,900,760);
  ctx.lineWidth=10;ctx.beginPath();ctx.moveTo(540,560);ctx.lineTo(540,820);ctx.moveTo(540,960);ctx.lineTo(540,1320);ctx.moveTo(90,940);ctx.lineTo(380,940);ctx.moveTo(700,940);ctx.lineTo(990,940);ctx.stroke();
  ctx.fillStyle='rgba(15,27,45,.55)';ctx.font='30px Anton';ctx.textAlign='center';ctx.fillText('KITCHEN',300,640);ctx.fillText('BEDROOM',780,640);ctx.fillText('HALL',300,1280);ctx.fillText('BEDROOM',780,1280);
  const m=eIO(clamp(prog(t,A.middle-.4,.8)));const rx=lerp(220,540,m),ry=lerp(760,900,m);arcs(rx,ry,t,'rgba(34,197,94,.9)',{a0:0,a1:Math.PI*2,r0:30,gap:lerp(40,90,m),lw:6});router(rx,ry,lerp(120,150,m),t);
  inAt(t,A.lift-.1,p=>{scaled(230,1395,p,()=>label(0,0,'HIGH UP',{size:40,col:K.ok,fg:'#fff'}));});
  inAt(t,A.middle-.1,p=>scaled(540,1395,p,()=>label(0,0,'MIDDLE',{size:40,col:K.ok,fg:'#fff'})));
  inAt(t,A.kitchen-.2,p=>scaled(850,1395,p,()=>label(0,0,'NOT KITCHEN',{size:40,col:K.bad,fg:'#fff'})));
  headline(t,'FIX IT FREE',a+.05,{y:300,col:'#0E7490',fg:'#fff',size:116});}
function sPayoff(t,a,b){studio(t,{zoom:lerp(1.03,1.1,eIO(prog(t,a,b-a)))});photoHost(t,{x:800,y:760,sc:1.05,enter:a,poses:[[a,'explain'],[A.walls9-.4,'point']],exprs:[[a,'happy'],[A.walls9,'smirk']]});
  brickWall(200,820,140,360);arcs(140,760,t,'rgba(250,204,21,.9)',{a0:-Math.PI*.5,a1:Math.PI*.2,r0:20,gap:40,lw:6});
  inAt(t,A.never-.1,p=>scaled(280,680,p,()=>label(0,0,'NOT THE ROOM',{size:44,col:'#fff',fg:C.navy})));
  inAt(t,A.walls9-.1,p=>scaled(280,1240,p,()=>label(0,0,'THE WALLS',{size:56,col:C.gold,fg:C.navy})));
  headline(t,'BLAME THE WALLS',a+.05,{y:280,col:C.gold,fg:C.navy,size:104});dust(t,'rgba(255,255,255,.6)',30);}
