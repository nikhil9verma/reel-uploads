// ---------- reel 10: AI found cracks in the internet's locks ----------
function buildScenes(){A={};
  A.ai=at('ai');A.easy=at('easy');A.hard=at('insanely');A.bank=at('bank');A.upi=at('upi');A.chats=at('chats');A.nsa=at("america's");A.weak=at('weaknesses');
  A.rsa=at('rsa');A.fell=at('fell');A.calm=at('calm');A.didnt=at("didn't");A.along=at('along');A.secret=at('secret');A.pq=at('post-quantum');A.diff=at('different');A.isnt=at("isn't");A.race=at('race');
  buildFromLines([sHook,sPrimes,sGuards,sNSA,sAlarm,sCalm,sTwist,sSecret,sFix,sPayoff],[1,0,0,0,0,1,1,0,0,1]);}
function sHook(t,a,b){studio(t,{zoom:lerp(1.12,1.03,eIO(prog(t,a,b-a)))});
  photoHost(t,{x:770,y:760,sc:1.05,poses:[[0,'point'],[A.ai-.3,'explain']],exprs:[[0,'serious'],[A.ai,'surprised']]});
  inAt(t,.15,p=>scaled(300,980,p,()=>{glassPanel(-220,-260,440,520,1);padlock(0,20,150,{glow:.8,crack:prog(t,A.ai,.8)});}));
  headline(t,t<A.ai-.3?'EVERY PADLOCK\nONLINE':'AI FOUND\nCRACKS',t<A.ai-.3?.05:A.ai-.3,{y:260,size:92,col:t<A.ai-.3?C.navy:C.red});dust(t);}
function sPrimes(t,a,b){bgDark();
  inAt(t,a+.1,p=>{bigText(300,700,'7,919',110,C.gold,{stroke:'#0B0D1E',sc:p});bigText(540,700,'×',110,'#fff',{stroke:'#0B0D1E',sc:p});bigText(790,700,'6,661',110,C.gold,{stroke:'#0B0D1E',sc:p});});
  inAt(t,A.easy-.3,p=>{bigText(540,880,'= 52,748,459',120,'#fff',{stroke:'#0B0D1E',sc:p});tick(540,1020,50,prog(t,A.easy,.4));label(540,1110,'EASY',{size:54,col:'#16A34A'});});
  inAt(t,A.hard-.3,p=>{ctx.save();ctx.globalAlpha=clamp(p);for(let i=0;i<4;i++){ctx.font='34px Mont';ctx.fillStyle='rgba(255,255,255,.55)';ctx.textAlign='center';ctx.fillText('?'.repeat(6)+' × '+'?'.repeat(6),540+Math.sin(t*9+i)*12,1240+i*46);}ctx.restore();label(540,1420,'NOW TRY 600 DIGITS BACKWARDS',{size:44,col:C.red});});
  headline(t,t<A.hard-.3?'MULTIPLY: EASY':'SPLIT IT: HARD',t<A.hard-.3?a+.05:A.hard-.3,{y:300,col:t<A.hard-.3?'#16A34A':C.red,size:104});}
function sGuards(t,a,b){bgStudio('#E0E7FF','#A5B4FC');inAt(t,a+.05,p=>scaled(540,1000,p,()=>phone(0,0,620,{screen:'#0F172A'})));
  [['BANK',A.bank,'#2563EB'],['UPI',A.upi,'#16A34A'],['CHATS',A.chats,'#F59E0B']].forEach(([s,tt,c],i)=>inAt(t,tt-.15,p=>scaled(540,800+i*190,p,()=>{ctx.fillStyle=c;rr(-200,-70,400,140,30);ctx.fill();padlock(-120,0,52,{col:'#fff',body:c});ctx.font='60px Anton';ctx.fillStyle='#fff';ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillText(s,-50,4);})));
  headline(t,'ONE-WAY MATHS\nGUARDS YOUR...',a+.05,{y:260,size:88});}
function sNSA(t,a,b){bgStudio('#F5F5F4','#D6D3D1');inAt(t,a+.05,p=>scaled(540,960,p,()=>paper(0,0,600,760,-.04,9,null)));
  inAt(t,A.nsa,p=>label(540,700,'US SECURITY AGENCY · DEC 2',{size:40,col:C.navy,a:clamp(p)}));
  inAt(t,A.weak-.1,p=>{ctx.save();ctx.translate(540,1080);ctx.rotate(-.12);ctx.scale(p,p);ctx.strokeStyle=C.red;ctx.lineWidth=10;rr(-300,-70,600,140,16);ctx.stroke();ctx.font='68px Anton';ctx.fillStyle=C.red;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('NEW WEAKNESSES',0,5);ctx.restore();});
  headline(t,'THE WARNING',a+.05,{y:300,col:C.red,size:110});}
function sAlarm(t,a,b){bgDark();const fl=.5+.5*Math.sin(t*12);ctx.fillStyle=`rgba(255,59,78,${.18*fl})`;ctx.fillRect(0,0,W,H);
  inAt(t,a+.1,p=>bubble(540,640,760,200,'Cloudflare boss:\nRSA could be affected',{size:54,a:clamp(p)}));
  inAt(t,A.rsa,p=>padlock(540,960,120,{col:C.red,crack:1,open:.4*p,glow:fl}));
  if(t>A.fell-.4){const pts=[.8,.85,.78,.82,.6,.5,.35,.3,.18];lineChart(170,1080,740,210,pts,prog(t,A.fell-.4,.9),C.red);label(540,1365,'CRYPTO PRICES FELL',{size:52,col:C.red,a:clamp(pop(t,A.fell))});}
  shake(t,A.rsa,.4,8);headline(t,'PANIC',a+.05,{y:300,col:C.red,size:130});}
function sCalm(t,a,b){studio(t,{zoom:1.05});photoHost(t,{x:760,y:780,sc:1.02,enter:a,poses:[[a,'explain'],[A.calm-.2,'shrug']],exprs:[[a,'serious'],[A.calm,'smirk']]});
  inAt(t,a+.2,p=>bubble(300,700,380,130,'OPENAI',{size:58,a:clamp(p)}));inAt(t,a+.5,p=>bubble(300,900,380,130,'ANTHROPIC',{size:58,col:'#FDE68A',tail:-1,a:clamp(p)}));
  inAt(t,A.calm-.1,p=>scaled(300,1150,p,()=>label(0,0,'CALM DOWN',{size:72,col:'#16A34A'})));
  headline(t,'JOINT STATEMENT',a+.05,{y:290,size:100});}
function sTwist(t,a,b){studio(t,{zoom:1.06,dim:.15});photoHost(t,{x:760,y:770,sc:1.02,enter:a,poses:[[a,'point'],[A.along-.3,'explainWide']],exprs:[[a,'surprised'],[A.along,'serious']]});
  inAt(t,A.didnt-.2,p=>scaled(300,760,p,()=>{chip(0,0,140,C.blue,1);cross(80,-80,44,prog(t,A.didnt,.3));}));
  inAt(t,A.along-.3,p=>scaled(300,1120,p,()=>{glassPanel(-200,-150,400,300,1);ctx.font='44px Mont';ctx.fillStyle=C.navy;ctx.textAlign='center';ctx.fillText('n = p × q',0,-30);ctx.fillStyle=C.red;ctx.fillText('crack since day 1',0,50);}));
  headline(t,'THE TWIST',a+.05,{y:290,col:C.red,size:110});}
function sSecret(t,a,b){bgStudio('#ECFDF5','#6EE7B7');inAt(t,a+.05,p=>scaled(540,900,p,()=>{ctx.fillStyle='#374151';rr(-260,-260,520,520,40);ctx.fill();ctx.strokeStyle='#9CA3AF';ctx.lineWidth=20;ctx.beginPath();ctx.arc(0,0,150,0,7);ctx.stroke();
    ctx.save();ctx.rotate(t*.8);for(let i=0;i<6;i++){ctx.rotate(Math.PI/3);ctx.fillStyle='#D1D5DB';ctx.fillRect(-12,-150,24,70);}ctx.restore();}));
  inAt(t,A.secret-.2,p=>label(540,1260,'METHOD: KEPT SECRET',{size:58,col:C.navy,a:clamp(p)}));
  headline(t,'NOT AN IMMEDIATE\nTHREAT',a+.05,{y:260,col:'#065F46',size:90});}
function sFix(t,a,b){bgDark();const q=prog(t,A.pq-.3,1.2);ctx.save();ctx.strokeStyle=`rgba(25,184,168,${.6*q})`;ctx.lineWidth=3;
  for(let i=0;i<12;i++)for(let j=0;j<16;j++){const x=120+i*76+(j%2)*38,y=480+j*70;ctx.beginPath();ctx.arc(x,y,5,0,7);ctx.stroke();if(i<11){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+76,y);ctx.stroke();}}ctx.restore();
  inAt(t,A.pq-.2,p=>padlock(540,960,150*p,{col:C.teal,glow:1}));
  inAt(t,A.diff-.2,p=>label(540,1300,'BUILT ON DIFFERENT MATHS',{size:54,col:C.teal,a:clamp(p)}));
  headline(t,t<A.pq-.3?'THE FIX EXISTS':'POST-QUANTUM',t<A.pq-.3?a+.05:A.pq-.3,{y:300,col:C.teal,fg:'#fff',size:104});}
function sPayoff(t,a,b){studio(t,{zoom:lerp(1.03,1.1,eIO(prog(t,a,b-a)))});photoHost(t,{x:540,y:740,sc:1.1,enter:a,poses:[[a,'explain'],[A.race-.3,'explainWide']],exprs:[[a,'happy'],[A.race-.3,'excited']]});
  if(t<A.race-.4)headline(t,'NOT BROKEN TODAY',A.isnt-.4,{y:290,size:100,col:'#16A34A'});else headline(t,'THE RACE TO CHANGE\nEVERY LOCK HAS BEGUN',A.race-.4,{y:270,col:C.gold,fg:C.navy,size:84});
  dust(t,'rgba(255,220,140,.7)',40);}
