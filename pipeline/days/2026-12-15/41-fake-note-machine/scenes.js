// ---------- reel 41: how a shop's note-counting machine catches a fake note (UV, magnetic ink, infrared) ----------
const K={note:'#C4B5FD',noteD:'#7C3AED',noteL:'#EDE9FE',uv:'#7C3AED',uvL:'#A78BFA',glow:'#E0F2FE',fib:'#4ADE80',mag:'#38BDF8',ir:'#F43F5E',ok:'#22C55E',bad:'#EF4444',mach:'#334155',machL:'#475569'};
const aw=(w,li,last=0)=>{let r=null;for(const x of WORDS)if(x[3]===li&&norm(x[0])===norm(w)){r=x[1];if(!last)return r;}if(r!==null)return r;console.error('anchor missing',w,li);return LS(li);};
// a generic, made-up banknote (no real design, portrait or emblem): coloured paper, "500" numerals, a thread line
function bnote(x,y,w,{rot=0,uv=0,fake=0,ir=0,tape=0,a=1,label500=1}={}){const h=w*.45;ctx.save();ctx.globalAlpha=a;ctx.translate(x,y);ctx.rotate(rot);
  let base=K.note;if(uv)base=fake?'#F0F9FF':'#2E1065';if(ir)base='#D1D5DB';
  if(uv&&fake){ctx.shadowColor='#E0F2FE';ctx.shadowBlur=70*uv;}
  ctx.fillStyle=base;rr(-w/2,-h/2,w,h,w*.03);ctx.fill();ctx.shadowBlur=0;
  if(!uv&&!ir){ctx.strokeStyle=K.noteD;ctx.lineWidth=w*.01;rr(-w/2+w*.04,-h/2+w*.04,w-w*.08,h-w*.08,w*.02);ctx.stroke();
    ctx.globalAlpha=a*.35;ctx.fillStyle=K.noteD;ctx.beginPath();ctx.ellipse(-w*.1,0,w*.13,h*.32,0,0,7);ctx.fill();ctx.globalAlpha=a;}
  if(ir){ctx.fillStyle='#374151';ctx.fillRect(-w*.42,-h*.3,w*.25,h*.12);ctx.beginPath();ctx.ellipse(-w*.1,0,w*.13,h*.32,0,0,7);ctx.fill();}
  ctx.fillStyle=uv&&!fake?K.fib:(ir?'#374151':K.noteD);ctx.font=`${w*.12}px Anton`;ctx.textAlign='center';ctx.textBaseline='middle';if(label500){ctx.fillText('500',w*.32,-h*.22);if(!ir)ctx.fillText('500',-w*.36,h*.26);}
  if(uv&&!fake){for(let i=0;i<14;i++){ctx.strokeStyle=i%2?K.fib:'#60A5FA';ctx.lineWidth=3;const fx=(rand(i)-.5)*w*.9,fy=(rand(i+7)-.5)*h*.8;ctx.beginPath();ctx.moveTo(fx,fy);ctx.lineTo(fx+w*.03,fy+w*.02);ctx.stroke();}}
  ctx.strokeStyle=uv&&!fake?'#FDE047':(ir?'#374151':'#64748B');ctx.lineWidth=w*.012;ctx.setLineDash(ir?[]:[w*.04,w*.02]);ctx.beginPath();ctx.moveTo(w*.12,-h/2);ctx.lineTo(w*.12,h/2);ctx.stroke();ctx.setLineDash([]);
  if(tape){ctx.fillStyle='rgba(254,243,199,.75)';ctx.save();ctx.rotate(-.5);ctx.fillRect(-w*.08,-h*.6,w*.16,h*1.2);ctx.restore();}
  ctx.restore();}
function machine(x,y,s,t,{run=0,alarm=0}={}){ctx.save();ctx.translate(x,y);ctx.fillStyle=K.mach;rr(-s*.5,-s*.3,s,s*.55,s*.06);ctx.fill();ctx.fillStyle=K.machL;rr(-s*.42,-s*.42,s*.84,s*.16,s*.04);ctx.fill();
  ctx.fillStyle='#0F172A';rr(-s*.3,-s*.18,s*.36,s*.14,s*.02);ctx.fill();ctx.fillStyle=alarm?K.bad:'#4ADE80';ctx.font=`${s*.09}px Anton`;ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.fillText(alarm?'ERR UV':String(Math.min(100,Math.floor(run*100))).padStart(3,'0'),-s*.12,-s*.11);
  ctx.fillStyle=alarm&&Math.sin(t*20)>0?K.bad:'#64748B';ctx.beginPath();ctx.arc(s*.3,-s*.11,s*.05,0,7);ctx.fill();
  ctx.fillStyle='#1E293B';rr(-s*.4,s*.08,s*.8,s*.1,s*.02);ctx.fill();ctx.restore();}
function uvLamp(x,y,s,on=1){ctx.save();ctx.translate(x,y);ctx.fillStyle='#1F2937';rr(-s*.5,-s*.12,s,s*.24,s*.06);ctx.fill();ctx.fillStyle=on?K.uvL:'#4B5563';rr(-s*.44,s*.04,s*.88,s*.08,s*.04);ctx.fill();
  if(on){const g=ctx.createLinearGradient(0,s*.1,0,s*1.4);g.addColorStop(0,'rgba(167,139,250,.55)');g.addColorStop(1,'rgba(167,139,250,0)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(-s*.44,s*.1);ctx.lineTo(s*.44,s*.1);ctx.lineTo(s*.7,s*1.4);ctx.lineTo(-s*.7,s*1.4);ctx.closePath();ctx.fill();}ctx.restore();}
function buildScenes(){A={};
  A.flicking=aw('flicking',0);A.beep=aw('beep',0);A.stops=aw('stops',0);
  A.perfect=aw('perfect',1);A.see1=aw('see',1);
  A.three=aw('three',2);A.blink=aw('blink',2);
  A.uv3=aw('ultraviolet',3);A.ordinary=aw('ordinary',3);A.glow3=aw('glow',3);
  A.real4=aw('real',4);A.dark=aw('dark',4);A.numbers=aw('numbers',4);A.light4=aw('light',4,1);
  A.magnets=aw('magnets',5);A.magnetic=aw('magnetic',5);A.sensor=aw('sensor',5);A.flies=aw('flies',5);
  A.infrared=aw('infrared',6);A.vanish=aw('vanish',6);A.photocopy=aw('photocopy',6);A.pattern=aw('pattern',6);
  A.twist=aw('twist',7);A.fake7=aw('fake',7);A.brighter=aw('brighter',7);
  A.perfect8=aw('perfect',8);A.worn=aw('worn',8);A.stack=aw('stack',8);
  A.counting=aw('counting',9);A.liar=aw('liar',9);
  buildFromLines([sHook,sLooks,sThree,sUV,sReal,sMag,sIR,sTwist,sHonest,sPayoff],[1,0,0,0,0,0,0,1,0,1]);}
function sHook(t,a,b){studio(t,{zoom:lerp(1.12,1.03,eIO(prog(t,a,b-a))),dim:.2});
  photoHost(t,{x:820,y:800,sc:.95,poses:[[0,'point'],[A.beep-.2,'shrug']],exprs:[[0,'excited'],[A.beep,'surprised']]});
  const stop=t>A.beep;const run=stop?.47:clamp(prog(t,A.flicking-.3,A.beep-A.flicking+.3))*.47;machine(310,1080,480,t,{run,alarm:stop});
  for(let i=0;i<5;i++){const ph=stop?0:(t*4+i/5)%1;bnote(310,900-i*6-(stop?0:ph*30),300,{a:stop?1:.8});}
  if(stop){bnote(310,780,300,{rot:-.2});inAt(t,A.beep-.05,p=>scaled(310,600,p,()=>label(0,0,'BEEP!',{size:80,col:K.bad,fg:'#fff'})));}
  headline(t,stop?'ONE NOTE. STOPPED.':'COUNTING...',.05,{y:280,size:stop?92:110,col:C.navy});dust(t);}
function sLooks(t,a,b){bgStudio('#EDE9FE','#C4B5FD');const p=pop(t,a,.5);bnote(540,920,760*Math.max(.01,p));
  const mg=eIO(clamp(prog(t,A.perfect-.4,.8)));ctx.save();ctx.translate(lerp(900,640,mg),lerp(1300,900,mg));ctx.strokeStyle=C.navy;ctx.lineWidth=18;ctx.beginPath();ctx.arc(0,0,110,0,7);ctx.stroke();ctx.lineWidth=26;ctx.beginPath();ctx.moveTo(78,78);ctx.lineTo(170,170);ctx.stroke();ctx.restore();
  inAt(t,A.perfect-.1,p=>scaled(540,620,p,()=>label(0,0,'LOOKS PERFECT',{size:60,col:K.ok,fg:'#fff'})));
  inAt(t,A.see1-.2,p=>scaled(540,1330,p,()=>bigText(0,0,'SO WHAT DID IT SEE?',76,C.navy,{stroke:'#fff'})));
  note(540,450,'Illustration: a made-up note, not a real design',{size:26,col:'rgba(15,27,45,.7)'});
  headline(t,'TO YOUR EYES',a+.05,{y:300,col:C.navy,fg:'#fff',size:110});}
function sThree(t,a,b){bgDark();const items=[['UV',K.uvL],['MAGNET',K.mag],['INFRARED',K.ir]];
  items.forEach(([txt,col],i)=>{const p=pop(t,A.three+.15+i*.3,.4);if(p>0)scaled(540,640+i*200,p,()=>label(0,0,txt,{size:80,col,fg:'#fff'}));});
  inAt(t,A.blink-.2,p=>{stopwatch(540,1290,90,clamp(p),C.gold,'');scaled(540,1420,p,()=>label(0,0,'FASTER THAN A BLINK',{size:36,col:C.gold,fg:C.navy}));});
  headline(t,'3 INVISIBLE CHECKS',a+.05,{y:300,col:C.gold,fg:C.navy,size:100});}
function sUV(t,a,b){ctx.fillStyle='#0B0820';ctx.fillRect(0,0,W,H);uvLamp(540,560,560,t>A.uv3-.1);
  const g=clamp(prog(t,A.glow3-.3,.6));ctx.save();ctx.shadowColor='#E0F2FE';ctx.shadowBlur=90*g;ctx.fillStyle=g?`rgb(${lerp(203,240,g)|0},${lerp(213,249,g)|0},255)`:'#CBD5E1';rr(240,920,600,300,14);ctx.fill();ctx.restore();
  ctx.fillStyle='#334155';ctx.font='600 30px Mont';ctx.textAlign='center';ctx.fillText('ORDINARY PAPER',540,1080);
  inAt(t,A.ordinary-.1,p=>scaled(540,1330,p,()=>label(0,0,'BRIGHTENERS GLOW',{size:60,col:'#E0F2FE',fg:C.navy})));
  headline(t,'CHECK 1: UV LIGHT',a+.05,{y:300,col:K.uvL,fg:'#fff',size:100});}
function sReal(t,a,b){ctx.fillStyle='#0B0820';ctx.fillRect(0,0,W,H);uvLamp(540,560,560,1);bnote(540,1060,680,{uv:1});
  inAt(t,A.dark-.1,p=>scaled(540,1360,p,()=>label(0,0,'REAL NOTE STAYS DARK',{size:54,col:'#fff',fg:C.navy})));
  inAt(t,A.numbers-.1,p=>scaled(540,780,p,()=>label(0,0,'ONLY NUMBERS + FIBRES GLOW',{size:40,col:K.fib,fg:C.navy})));
  note(540,1270,'Cotton-based paper with no optical brighteners',{size:26,col:'rgba(255,255,255,.75)'});
  headline(t,'THE REAL ONE',a+.05,{y:300,col:K.fib,fg:C.navy,size:110});}
function sMag(t,a,b){bgDark();const x=lerp(80,1380,clamp(prog(t,a,b-a)));bnote(x,820,520);
  ctx.fillStyle='#64748B';[460,1180].forEach(yy=>{});ctx.fillStyle='#475569';rr(470,990,140,80,12);ctx.fill();ctx.fillStyle='#fff';ctx.font='26px Anton';ctx.textAlign='center';ctx.fillText('SENSOR',540,1040);
  const pts=[];for(let i=0;i<=40;i++){const xx=i/40;const near=Math.abs((x-540)/520-(xx-.5))<.5;const v=near&&((xx*13|0)%3===0)?.85:.15;pts.push(v);}
  lineChart(160,1110,760,180,pts,clamp(prog(t,A.sensor-.3,1.5)),K.mag,8);
  inAt(t,A.magnetic-.1,p=>scaled(540,560,p,()=>label(0,0,'MAGNETIC INK',{size:62,col:K.mag,fg:C.navy})));
  inAt(t,A.flies-.1,p=>scaled(540,1380,p,()=>label(0,0,'SENSOR FEELS IT',{size:46,col:'#fff',fg:C.navy})));
  headline(t,'CHECK 2: MAGNETS',a+.05,{y:300,col:K.mag,fg:C.navy,size:100});}
function sIR(t,a,b){bgStudio('#FFE4E6','#FDA4AF');const v=eIO(clamp(prog(t,A.vanish-.3,.7)));bnote(540,700,560);
  ctx.save();ctx.globalAlpha=v;bnote(540,1060,560,{ir:1});ctx.restore();
  ctx.fillStyle=C.navy;ctx.font='700 30px Mont';ctx.textAlign='center';ctx.fillText('NORMAL LIGHT',540,555);if(v>.3)ctx.fillText('INFRARED',540,915);
  inAt(t,A.vanish-.1,p=>scaled(830,1060,p,()=>label(0,0,'PARTS VANISH',{size:36,col:K.ir,fg:'#fff'})));
  inAt(t,A.photocopy-.1,p=>{scaled(540,1340,p,()=>label(0,0,'PHOTOCOPY: PATTERN WRONG',{size:44,col:C.navy,fg:'#fff'}));});
  headline(t,'CHECK 3: INFRARED',a+.05,{y:300,col:K.ir,fg:'#fff',size:100});}
function sTwist(t,a,b){ctx.fillStyle='#0B0820';ctx.fillRect(0,0,W,H);photoHost(t,{x:820,y:780,sc:.95,enter:a,poses:[[a,'point'],[A.brighter-.3,'explain']],exprs:[[a,'suspicious'],[A.brighter,'surprised']]});
  uvLamp(290,520,420,1);bnote(290,820,360,{uv:1});const f=clamp(prog(t,A.fake7-.3,.6));bnote(290,1130,360,{uv:1,fake:1,});
  ctx.save();ctx.globalAlpha=1-f;bnote(290,1130,360,{uv:1});ctx.restore();
  ctx.fillStyle='#fff';ctx.font='700 28px Mont';ctx.textAlign='center';ctx.fillText('REAL',290,950);ctx.fillText('FAKE',290,1265);
  inAt(t,A.brighter-.1,p=>scaled(290,1360,p,()=>label(0,0,'FAKE SHINES BRIGHTER',{size:36,col:'#E0F2FE',fg:C.navy})));
  headline(t,'THE TWIST',a+.05,{y:280,col:C.red,fg:'#fff',size:110});}
function sHonest(t,a,b){bgStudio('#F1F5F9','#CBD5E1');bnote(540,760,520,{tape:1,rot:.05});
  inAt(t,A.worn-.1,p=>scaled(540,560,p,()=>label(0,0,'WORN OR TAPED? CAN BEEP TOO',{size:40,col:C.navy,fg:'#fff'})));
  const items=[['UV',K.uvL],['MAGNET',K.mag],['IR',K.ir]];items.forEach(([txt,col],i)=>{const p=pop(t,A.stack-.2+i*.15,.4);if(p>0){scaled(250+i*290,1110,p,()=>label(0,0,txt,{size:48,col,fg:'#fff'}));tick(250+i*290,1230,40,clamp(p));}});
  inAt(t,A.stack,p=>scaled(540,1360,p,()=>label(0,0,'ALL THREE TOGETHER',{size:50,col:K.ok,fg:'#fff'})));
  headline(t,'NO CHECK IS PERFECT',a+.05,{y:300,col:C.navy,fg:'#fff',size:96});}
function sPayoff(t,a,b){studio(t,{zoom:lerp(1.03,1.1,eIO(prog(t,a,b-a)))});photoHost(t,{x:800,y:760,sc:1.05,enter:a,poses:[[a,'explain'],[A.liar-.5,'point']],exprs:[[a,'happy'],[A.liar,'smirk']]});
  machine(300,1060,420,t,{alarm:1});bnote(300,870,260,{rot:-.2});
  inAt(t,A.liar-.2,p=>scaled(300,1210,p,()=>label(0,0,'CAUGHT A LIAR',{size:50,col:K.bad,fg:'#fff'})));
  headline(t,'NOT COUNTING. CATCHING.',a+.05,{y:280,col:C.gold,fg:C.navy,size:86});dust(t,'rgba(255,220,140,.7)',40);}
