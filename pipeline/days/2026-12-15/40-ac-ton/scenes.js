// ---------- reel 40: why your AC is measured in "tons" (the 1833 ice ship to Calcutta) ----------
const K={ice:'#BAE6FD',iceD:'#7DD3FC',iceL:'#F0F9FF',sea:'#1E3A8A',seaL:'#3B82F6',wood:'#92400E',woodD:'#78350F',hot:'#F97316',ok:'#22C55E',bad:'#EF4444',ac:'#F8FAFC',acD:'#CBD5E1',pipe:'#94A3B8'};
const aw=(w,li,last=0)=>{let r=null;for(const x of WORDS)if(x[3]===li&&norm(x[0])===norm(w)){r=x[1];if(!last)return r;}if(r!==null)return r;console.error('anchor missing',w,li);return LS(li);};
function iceBlock(x,y,s,{melt=0,glow=0}={}){ctx.save();ctx.translate(x,y);const h=s*(1-melt*.7);
  if(glow){ctx.shadowColor=K.ice;ctx.shadowBlur=40*glow;}
  ctx.fillStyle=K.iceD;ctx.beginPath();ctx.moveTo(-s/2,-h);ctx.lineTo(-s/2+s*.2,-h-s*.18);ctx.lineTo(s/2+s*.2,-h-s*.18);ctx.lineTo(s/2+s*.2,-s*.18);ctx.lineTo(s/2,0);ctx.closePath();ctx.fill();ctx.shadowBlur=0;
  ctx.fillStyle=K.ice;ctx.fillRect(-s/2,-h,s,h);ctx.fillStyle=K.iceL;ctx.globalAlpha=.7;ctx.fillRect(-s/2+s*.08,-h+s*.08,s*.12,h*.6);ctx.globalAlpha=1;
  if(melt>0){ctx.fillStyle='rgba(125,211,252,.55)';ctx.beginPath();ctx.ellipse(0,4,s*(.6+melt*.5),s*.08+melt*s*.05,0,0,7);ctx.fill();}
  ctx.restore();}
function ship(x,y,s,t){ctx.save();ctx.translate(x,y+Math.sin(t*1.6)*8);ctx.rotate(Math.sin(t*1.2)*.03);
  ctx.fillStyle=K.woodD;ctx.beginPath();ctx.moveTo(-s*.55,0);ctx.lineTo(s*.6,0);ctx.lineTo(s*.45,s*.2);ctx.lineTo(-s*.45,s*.2);ctx.closePath();ctx.fill();
  ctx.fillStyle=K.wood;ctx.fillRect(-s*.5,-s*.04,s*1.05,s*.06);
  for(let i=0;i<4;i++)iceBlock(-s*.32+i*s*.2,-s*.02,s*.13);
  ctx.strokeStyle='#4B2E14';ctx.lineWidth=s*.02;[-.15,.2].forEach(px=>{ctx.beginPath();ctx.moveTo(s*px,-s*.04);ctx.lineTo(s*px,-s*.75);ctx.stroke();});
  ctx.fillStyle='#FEF3C7';[-.15,.2].forEach((px,i)=>{ctx.beginPath();ctx.moveTo(s*px+4,-s*.72);ctx.quadraticCurveTo(s*(px+.22),-s*.45,s*px+4,-s*.2);ctx.closePath();ctx.fill();});ctx.restore();}
function sea(y,t){ctx.fillStyle=K.sea;ctx.fillRect(0,y,W,H-y);ctx.strokeStyle='rgba(147,197,253,.6)';ctx.lineWidth=5;for(let r=0;r<4;r++){ctx.beginPath();for(let x=0;x<=W;x+=20){const yy=y+20+r*60+Math.sin(x*.02+t*2+r)*10;x?ctx.lineTo(x,yy):ctx.moveTo(x,yy);}ctx.stroke();}}
function acIndoor(x,y,w,{on=0,t=0,txt=''}={}){ctx.save();ctx.translate(x,y);ctx.fillStyle=K.ac;ctx.shadowColor='rgba(0,0,0,.25)';ctx.shadowBlur=20;rr(-w/2,-w*.14,w,w*.28,w*.05);ctx.fill();ctx.shadowBlur=0;
  ctx.fillStyle=K.acD;ctx.fillRect(-w*.45,w*.06,w*.9,w*.04);ctx.fillStyle=on?K.ok:'#94A3B8';ctx.beginPath();ctx.arc(w*.4,-w*.06,w*.012,0,7);ctx.fill();
  if(txt){ctx.fillStyle='#0F172A';ctx.font=`700 ${w*.06}px Mont`;ctx.textAlign='center';ctx.fillText(txt,0,-w*.02);}
  if(on){ctx.strokeStyle='rgba(125,211,252,.8)';ctx.lineWidth=5;for(let i=0;i<4;i++){const ph=(t*.8+i*.25)%1;ctx.globalAlpha=1-ph;ctx.beginPath();ctx.moveTo(-w*.3+i*w*.2,w*.16+ph*90);ctx.quadraticCurveTo(-w*.25+i*w*.2,w*.2+ph*90,-w*.3+i*w*.2,w*.26+ph*90);ctx.stroke();}ctx.globalAlpha=1;}ctx.restore();}
function acOutdoor(x,y,s,t,{hot=0}={}){ctx.save();ctx.translate(x,y);ctx.fillStyle='#E2E8F0';ctx.shadowColor='rgba(0,0,0,.3)';ctx.shadowBlur=20;rr(-s*.6,-s*.45,s*1.2,s*.9,s*.06);ctx.fill();ctx.shadowBlur=0;
  ctx.fillStyle='#334155';ctx.beginPath();ctx.arc(-s*.12,0,s*.34,0,7);ctx.fill();ctx.save();ctx.translate(-s*.12,0);ctx.rotate(t*14);ctx.fillStyle='#94A3B8';for(let i=0;i<3;i++){ctx.rotate(Math.PI*2/3);ctx.beginPath();ctx.ellipse(s*.15,0,s*.15,s*.06,0,0,7);ctx.fill();}ctx.restore();
  ctx.strokeStyle='#CBD5E1';ctx.lineWidth=3;for(let i=0;i<7;i++){ctx.beginPath();ctx.moveTo(-s*.46,-s*.34+i*s*.11);ctx.lineTo(s*.22,-s*.34+i*s*.11);ctx.stroke();}
  if(hot){ctx.strokeStyle=`rgba(249,115,22,${.85*hot})`;ctx.lineWidth=8;ctx.lineCap='round';for(let i=0;i<4;i++){const ph=(t*1.2+i*.25)%1;ctx.globalAlpha=hot*(1-ph);ctx.beginPath();const yy=-s*.3+i*s*.2;ctx.moveTo(-s*.7-ph*260,yy);ctx.quadraticCurveTo(-s*.8-ph*260,yy-25,-s*.9-ph*260,yy);ctx.quadraticCurveTo(-s*1-ph*260,yy+25,-s*1.1-ph*260,yy);ctx.stroke();}ctx.globalAlpha=1;}
  ctx.restore();}
function scaleW(x,y,s,val){ctx.save();ctx.translate(x,y);ctx.fillStyle='#334155';rr(-s*.6,0,s*1.2,s*.16,s*.04);ctx.fill();ctx.fillStyle='#0F172A';rr(-s*.25,s*.03,s*.5,s*.1,s*.02);ctx.fill();
  ctx.fillStyle='#4ADE80';ctx.font=`${s*.08}px Anton`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(val,0,s*.08);ctx.restore();}
function buildScenes(){A={};
  A.ship=aw('ship',0);A.calcutta=aw('calcutta',0);A.cargo=aw('cargo',0);A.ice0=aw('ice',0,1);
  A.hiding=aw('hiding',1);A.ton1=aw('ton',1,1);
  A.weighs=aw('weighs',2);A.fifty=aw('fifty',2);A.go=aw('go',2,1);
  A.cooled=aw('cooled',3);A.cut=aw('cut',3);A.lakes=aw('lakes',3);
  A.machines=aw('machines',4);A.ice4=aw('ice',4);
  A.melts=aw('melts',5);A.single=aw('single',5);A.day=aw('day',5);
  A.twist=aw('twist',6);A.cold=aw('cold',6);A.moves=aw('moves',6);
  A.soaks=aw('soaks',7);A.compressor=aw('compressor',7);A.throws=aw('throws',7);
  A.hotair=aw('hot',8);A.bedroom=aw("bedroom's",8);A.leaving=aw('leaving',8);
  A.weight9=aw('weight',9);A.beat=aw('beat',9);A.every=aw('every',9);
  buildFromLines([sHook,sTon,sWeight,sLake,sMachines,sDef,sTwist,sCycle,sOutdoor,sPayoff],[1,0,0,0,0,0,1,0,0,1]);}
function sHook(t,a,b){bgStudio('#FDE68A','#FB923C');sea(1180,t);ship(430,1150,560,t);
  photoHost(t,{x:860,y:760,sc:.82,poses:[[0,'point'],[A.cargo,'explain']],exprs:[[0,'excited'],[A.ice0-.2,'surprised']]});
  inAt(t,A.calcutta-.1,p=>scaled(330,600,p,()=>label(0,0,'BOSTON → CALCUTTA',{size:46,col:C.navy,fg:'#fff'})));
  inAt(t,A.ice0-.1,p=>scaled(430,1400,p,()=>bigText(0,0,'100 TONS OF ICE',84,K.iceL,{stroke:C.navy})));
  note(540,495,'Ship Tuscany, arrived Calcutta Sept 1833 (about 180 tons loaded)',{size:26,col:'rgba(15,27,45,.8)'});
  headline(t,'1833',.05,{y:280,size:120,col:C.navy});}
function sTon(t,a,b){bgDark();const p=pop(t,a+.1,.5);acIndoor(540,800,760,{on:1,t,txt:''});
  inAt(t,A.ton1-.15,q=>scaled(540,800,q,()=>bigText(0,0,'1.5 TON',130,C.gold,{stroke:C.navy})));
  iceBlock(540,1260,220*p,{glow:.8+.2*Math.sin(t*4)});
  headline(t,'HIDING IN YOUR AC',a+.05,{y:300,col:K.iceD,fg:C.navy,size:100});}
function sWeight(t,a,b){bgStudio('#E0F2FE','#93C5FD');const d=eIO(clamp(prog(t,a,.6)));acIndoor(540,lerp(600,960,d),620);scaleW(540,1050,700,t>A.fifty-.1?'42 KG':'--');
  inAt(t,A.fifty-.1,p=>scaled(540,1290,p,()=>label(0,0,'LESS THAN 50 KG',{size:60,col:C.navy,fg:'#fff'})));
  inAt(t,A.go-.4,p=>scaled(540,580,p,()=>bigText(0,0,'WHERE IS THE TON?',80,C.red,{stroke:'#fff'})));
  note(540,1390,'Typical 1.5 ton split: indoor + outdoor units together',{size:26,col:'rgba(15,27,45,.7)'});
  headline(t,'WEIGH IT',a+.05,{y:300,col:C.navy,fg:'#fff',size:110});}
function sLake(t,a,b){bgStudio('#E0F2FE','#F8FAFC');ctx.fillStyle='#BFDBFE';ctx.fillRect(0,900,W,520);ctx.strokeStyle='#93C5FD';ctx.lineWidth=4;
  const cuts=clamp(prog(t,A.cut-.3,1.2));for(let i=1;i<6;i++){ctx.beginPath();ctx.moveTo(i*180,900);ctx.lineTo(i*180,900+520*cuts);ctx.stroke();}
  for(let j=1;j<3;j++){ctx.beginPath();ctx.moveTo(0,900+j*173);ctx.lineTo(W*cuts,900+j*173);ctx.stroke();}
  const lift=eIO(clamp(prog(t,A.lakes-.2,.8)));iceBlock(540,lerp(1080,760,lift),200,{glow:lift});
  ctx.fillStyle='#64748B';[[160,880],[920,880]].forEach(([x,y])=>{ctx.beginPath();ctx.arc(x,y-130,28,0,7);ctx.fill();rr(x-30,y-100,60,100,14);ctx.fill();});
  inAt(t,A.cooled-.1,p=>scaled(540,560,p,()=>label(0,0,'COOLING = ICE BLOCKS',{size:52,col:K.seaL,fg:'#fff'})));
  inAt(t,A.lakes-.1,p=>scaled(540,1340,p,()=>label(0,0,'CUT FROM FROZEN LAKES',{size:46,col:C.navy,fg:'#fff'})));
  headline(t,'NO AC. JUST ICE.',a+.05,{y:300,col:C.navy,fg:'#fff',size:100});}
function sMachines(t,a,b){bgDark();ctx.save();ctx.translate(540,920);ctx.fillStyle='#475569';rr(-300,-260,600,520,40);ctx.fill();ctx.fillStyle='#0F172A';ctx.beginPath();ctx.arc(0,-40,170,0,7);ctx.fill();
  ctx.strokeStyle=K.ice;ctx.lineWidth=10;ctx.beginPath();ctx.arc(0,-40,140,Math.PI*.8,Math.PI*2.2);ctx.stroke();const ang=Math.PI*.8+Math.PI*1.4*eIO(clamp(prog(t,A.ice4-.6,1)));
  ctx.strokeStyle=C.red;ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(0,-40);ctx.lineTo(Math.cos(ang)*120,-40+Math.sin(ang)*120);ctx.stroke();
  ctx.fillStyle=K.iceL;ctx.font='44px Anton';ctx.textAlign='center';ctx.fillText('TONS OF ICE',0,190);ctx.restore();
  inAt(t,A.machines-.1,p=>scaled(540,560,p,()=>label(0,0,'NEW: COOLING MACHINES',{size:50,col:C.gold,fg:C.navy})));
  inAt(t,A.ice4-.1,p=>scaled(540,1300,p,()=>bigText(0,0,'MEASURED IN ICE',80,K.ice,{stroke:C.navy})));
  headline(t,'THE ICE METER',a+.05,{y:300,col:K.ice,fg:C.navy,size:108});}
function sDef(t,a,b){bgStudio('#F0F9FF','#BAE6FD');const m=clamp(prog(t,A.melts,b-A.melts-.3));iceBlock(360,1150,300,{melt:m});
  stopwatch(800,900,170,clamp(prog(t,A.single-.3,b-A.single)),C.orange,'24 H');
  inAt(t,a+.2,p=>scaled(360,640,p,()=>label(0,0,'1 TON OF ICE',{size:54,col:C.navy,fg:'#fff'})));
  inAt(t,A.day-.1,p=>scaled(540,1300,p,()=>bigText(0,0,'= 1 TON OF COOLING',80,C.navy,{stroke:'#fff'})));
  note(540,1390,'US "short" ton = 907 kg. 1 ton = 12,000 BTU/h = about 3.5 kW of cooling',{size:25,col:'rgba(15,27,45,.75)'});
  headline(t,'MELTED IN ONE DAY',a+.05,{y:300,col:K.seaL,fg:'#fff',size:96});}
function sTwist(t,a,b){studio(t,{zoom:1.05,dim:.15});photoHost(t,{x:810,y:780,sc:1.0,enter:a,poses:[[a,'point'],[A.moves-.3,'explain']],exprs:[[a,'suspicious'],[A.cold,'surprised'],[A.moves,'smirk']]});
  inAt(t,A.cold-.1,p=>{scaled(280,820,p,()=>label(0,0,'MAKES COLD',{size:50,col:'#fff',fg:C.navy}));const q=clamp(prog(t,A.cold+.3,.4));if(q>0){ctx.strokeStyle=C.red;ctx.lineWidth=12;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(130,820);ctx.lineTo(130+300*q,820);ctx.stroke();}});
  inAt(t,A.moves-.1,p=>scaled(280,1000,p,()=>label(0,0,'MOVES HEAT',{size:62,col:K.hot,fg:'#fff'})));
  headline(t,'THE TWIST',a+.05,{y:280,col:C.red,fg:'#fff',size:110});}
function sCycle(t,a,b){bgDark();ctx.fillStyle='rgba(255,255,255,.06)';ctx.fillRect(0,450,540,980);acIndoor(270,700,420,{on:1,t});acOutdoor(820,1060,330,t,{hot:t>A.throws?1:0});
  ctx.fillStyle='rgba(255,255,255,.7)';ctx.font='700 30px Mont';ctx.textAlign='center';ctx.fillText('INSIDE',270,520);ctx.fillText('OUTSIDE',820,520);
  const path=[[270,780],[270,1300],[820,1300],[820,1240]];ctx.strokeStyle=K.pipe;ctx.lineWidth=14;ctx.beginPath();path.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.stroke();
  ctx.beginPath();ctx.moveTo(640,1060);ctx.lineTo(500,1060);ctx.lineTo(500,700);ctx.lineTo(480,700);ctx.stroke();
  for(let i=0;i<10;i++){const ph=(t*.25+i/10)%1;const L=520+550+60;let d=ph*L,x,y;if(d<520){x=270;y=780+d;}else if(d<1070){x=270+(d-520);y=1300;}else{x=820;y=1300-(d-1070);}
    ctx.fillStyle=lerpCol(K.iceD,K.hot,clamp(d/1070));ctx.beginPath();ctx.arc(x,y,12,0,7);ctx.fill();}
  ctx.fillStyle='#475569';rr(560,1250,140,100,16);ctx.fill();ctx.fillStyle='#fff';ctx.font='26px Anton';ctx.fillText('PUMP',630,1310);
  inAt(t,A.soaks-.1,p=>scaled(270,960,p,()=>label(0,0,'GAS SOAKS UP HEAT',{size:30,col:K.iceD,fg:C.navy})));
  inAt(t,A.compressor-.1,p=>scaled(630,1390,p,()=>label(0,0,'COMPRESSOR SQUEEZES',{size:32,col:C.gold,fg:C.navy})));
  inAt(t,A.throws-.1,p=>scaled(800,820,p,()=>label(0,0,'HEAT THROWN OUT',{size:36,col:K.hot,fg:'#fff'})));
  headline(t,'HOW IT REALLY WORKS',a+.05,{y:300,col:C.gold,fg:C.navy,size:96});}
function lerpCol(c1,c2,f){const a=parseInt(c1.slice(1),16),b=parseInt(c2.slice(1),16);const r=lerp(a>>16,b>>16,f)|0,g=lerp(a>>8&255,b>>8&255,f)|0,bb=lerp(a&255,b&255,f)|0;return `rgb(${r},${g},${bb})`;}
function sOutdoor(t,a,b){bgStudio('#FEF3C7','#FDBA74');ctx.fillStyle='#E7E5E4';ctx.fillRect(700,450,380,980);acOutdoor(720,980,420,t,{hot:1});
  inAt(t,A.hotair-.1,p=>scaled(330,620,p,()=>label(0,0,'HOT AIR OUT',{size:58,col:K.hot,fg:'#fff'})));
  inAt(t,A.bedroom-.1,p=>scaled(400,1330,p,()=>bigText(0,0,"YOUR ROOM'S HEAT",76,C.red,{stroke:'#fff'})));
  headline(t,'FEEL THAT BLAST?',a+.05,{y:300,col:C.red,fg:'#fff',size:104});}
function sPayoff(t,a,b){studio(t,{zoom:lerp(1.03,1.1,eIO(prog(t,a,b-a)))});photoHost(t,{x:800,y:760,sc:1.05,enter:a,poses:[[a,'explain'],[A.beat-.4,'point']],exprs:[[a,'happy'],[A.beat,'smirk']]});
  for(let i=0;i<6;i++){const p=pop(t,a+.2+i*.15,.4);if(p>0)iceBlock(110+(i%3)*125,1050-Math.floor(i/3)*125,105*p,{glow:.5});}
  inAt(t,A.beat-.1,p=>scaled(260,1150,p,()=>label(0,0,'~1,360 KG ICE A DAY',{size:40,col:K.iceD,fg:C.navy})));
  note(260,1225,'1.5 x 907 kg, at rated capacity',{size:24,col:'rgba(255,255,255,.9)'});
  headline(t,'NOT WEIGHT. ICE.',a+.05,{y:280,col:C.gold,fg:C.navy,size:104});dust(t,'rgba(200,235,255,.7)',40);}
