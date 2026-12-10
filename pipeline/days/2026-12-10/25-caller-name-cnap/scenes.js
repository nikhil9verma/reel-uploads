// ---------- reel 25: who told your phone the caller's name? (crowd vs CNAP) ----------
const K={crowd:'#2563EB',sim:'#16A34A',spam:'#DC2626',ui:'#111827'};
function callScreen(x,y,s,{num='+91 98XXX XX341',name='',nameCol='#fff',sub='Incoming call',ring=0,t=0,tag=''}={}){ctx.save();ctx.translate(x,y);const w=s*.52,h=s;
  ctx.shadowColor='rgba(0,0,0,.35)';ctx.shadowBlur=40;ctx.shadowOffsetY=16;ctx.fillStyle='#20242C';rr(-w/2,-h/2,w,h,s*.08);ctx.fill();ctx.shadowColor='transparent';
  const g=ctx.createLinearGradient(0,-h/2,0,h/2);g.addColorStop(0,'#1E293B');g.addColorStop(1,'#0F172A');ctx.fillStyle=g;rr(-w/2+s*.025,-h/2+s*.025,w-s*.05,h-s*.05,s*.065);ctx.fill();
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='rgba(255,255,255,.6)';ctx.font=`600 ${s*.035}px Mont`;ctx.fillText(sub,0,-h*.36);
  if(ring){for(let i=0;i<2;i++){const q=(t*1.2+i*.5)%1;ctx.strokeStyle=`rgba(255,255,255,${.5*(1-q)})`;ctx.lineWidth=4;ctx.beginPath();ctx.arc(0,-h*.18,s*.09+q*s*.08,0,7);ctx.stroke();}}
  ctx.fillStyle='#475569';ctx.beginPath();ctx.arc(0,-h*.18,s*.085,0,7);ctx.fill();ctx.fillStyle='#94A3B8';ctx.beginPath();ctx.arc(0,-h*.2,s*.032,0,7);ctx.fill();ctx.beginPath();ctx.ellipse(0,-h*.13,s*.05,s*.03,0,Math.PI,0);ctx.fill();
  if(name){ctx.fillStyle=nameCol;let fs=s*.07;ctx.font=`${fs}px Anton`;while(ctx.measureText(name).width>w*.88&&fs>10){fs-=2;ctx.font=`${fs}px Anton`;}ctx.fillText(name,0,-h*.02);}
  ctx.fillStyle='rgba(255,255,255,.85)';ctx.font=`600 ${s*.042}px Mont`;ctx.fillText(num,0,name?h*.06:-h*.02);
  if(tag){ctx.font=`600 ${s*.032}px Mont`;ctx.fillStyle='rgba(255,255,255,.55)';ctx.fillText(tag,0,h*.13);}
  [[-w*.25,'#EF4444'],[w*.25,'#22C55E']].forEach(([bx,c])=>{ctx.fillStyle=c;ctx.beginPath();ctx.arc(bx,h*.34,s*.055,0,7);ctx.fill();});ctx.restore();}
function simCard(x,y,s,col='#F8FAFC',rot=0){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(-s*.5,-s*.7);ctx.lineTo(s*.25,-s*.7);ctx.lineTo(s*.5,-s*.45);ctx.lineTo(s*.5,s*.7);ctx.lineTo(-s*.5,s*.7);ctx.closePath();ctx.fill();
  ctx.fillStyle='#EAB308';rr(-s*.28,-s*.2,s*.56,s*.45,s*.06);ctx.fill();ctx.strokeStyle='#A16207';ctx.lineWidth=s*.025;ctx.beginPath();ctx.moveTo(-s*.28,0);ctx.lineTo(s*.28,0);ctx.moveTo(0,-s*.2);ctx.lineTo(0,s*.25);ctx.stroke();ctx.restore();}
function db(x,y,s,col){ctx.save();ctx.translate(x,y);for(let i=2;i>=0;i--){ctx.fillStyle=shade(col,-i*.08);ctx.beginPath();ctx.ellipse(0,i*s*.35,s*.6,s*.18,0,0,7);ctx.fill();ctx.fillRect(-s*.6,i*s*.35-s*.35,s*1.2,s*.35);ctx.beginPath();ctx.ellipse(0,i*s*.35-s*.35,s*.6,s*.18,0,0,7);ctx.fillStyle=shade(col,.15);ctx.fill();}ctx.restore();}
function buildScenes(){A={};
  A.calls=at('calls');A.name=at('name');A.told=at('told');A.truecaller=at('truecaller');A.three=at('three');A.users=at('users');A.people=at('people');A.register=at('register');A.reports=at('reports');
  A.rahul=at('rahul');A.spam=at('spam');A.november=at('november');A.show=at('show',0,wi('november'));A.cnap=at('cnap');A.app=at('app',0,wi('cnap'));A.records=at('records');A.sim=at('sim');
  A.shared=at('shared');A.kept=at('kept');A.twist=at('twist');A.whose=at('whose');A.calling=at('calling');A.dad=at('dad\'s');A.see=at('see');A.scammer=at('scammer');A.real=at('real');A.trust=at('trust');
  A.pops=at('pops');A.crowd2=at('crowd',1);A.sim2=at('sim',3);
  buildFromLines([sHook,sApp,sCrowd,sLabels,sRule,sCnap,sSwap,sTwist,sDad,sScam,sPayoff],[1,0,0,0,0,0,0,1,0,0,1]);}
function sHook(t,a,b){studio(t,{zoom:lerp(1.12,1.03,eIO(prog(t,a,b-a)))});photoHost(t,{x:770,y:760,sc:1.05,poses:[[0,'point'],[A.told-.4,'shrug']],exprs:[[0,'surprised'],[A.told-.4,'suspicious']]});
  inAt(t,.1,p=>scaled(290,930,p,()=>callScreen(0,0,560,{name:t>A.name-.2?'ANKIT SHARMA':'',ring:1,t})));
  if(t>A.name)inAt(t,A.name,p=>scaled(290,1300,p,()=>bigText(0,0,'HOW?!',110,C.gold,{stroke:'#0B0D1E'})));
  headline(t,t<A.told-.4?'UNKNOWN NUMBER':'WHO TOLD\nYOUR PHONE?',t<A.told-.4?.05:A.told-.4,{y:270,size:94,col:t<A.told-.4?C.navy:C.red});dust(t);}
function sApp(t,a,b){bgDark();inAt(t,a+.05,p=>scaled(540,780,p,()=>{ctx.fillStyle=K.crowd;rr(-130,-130,260,260,60);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(0,-30,48,0,7);ctx.fill();ctx.beginPath();ctx.ellipse(0,70,85,50,0,Math.PI,0);ctx.fill();}));
  inAt(t,A.truecaller-.2,p=>label(540,1000,'TRUECALLER',{size:60,col:'#fff',fg:C.navy,a:clamp(p)}));
  counter(540,1250,0,350,t,A.three-.3,1.2,v=>Math.round(v)+'M+',150,C.gold,{stroke:'#0B0D1E'});inAt(t,A.users-.2,p=>label(540,1390,'USERS IN INDIA',{size:48,col:K.crowd,fg:'#fff',a:clamp(p)}));
  note(540,520,'Monthly users in India, reported March 2026',{size:28,col:'rgba(255,255,255,.75)'});headline(t,'THE APP ERA',a+.05,{y:300,col:K.crowd,fg:'#fff',size:110});}
function sCrowd(t,a,b){bgStudio('#DBEAFE','#93C5FD');const cols=['#1D4ED8','#7C3AED','#0891B2','#DB2777','#EA580C'];
  for(let i=0;i<5;i++)inAt(t,a+.1+i*.12,p=>scaled(150+i*195,1250,p,()=>figure(0,0,200,cols[i])));
  const tags=[['Rahul',A.register-.3],['Rahul Office',A.register+.1],['Spam!',A.reports-.3]];
  tags.forEach(([s,tt],i)=>inAt(t,tt,p=>scaled(220+i*320,990,p,()=>bubble(0,0,240,90,s,{size:40,col:i==2?'#FEE2E2':'#fff',fg:i==2?K.spam:C.navy}))));
  inAt(t,A.reports,p=>scaled(540,690,p,()=>db(0,0,150,K.crowd)));if(t>A.reports+.3){ctx.font='60px Anton';ctx.fillStyle=C.navy;ctx.textAlign='center';ctx.fillText('⬆',540,900);}
  headline(t,'NAMES FROM\nTHE CROWD',a+.05,{y:280,col:K.crowd,fg:'#fff',size:96});}
function sLabels(t,a,b){bgDark();inAt(t,a+.05,p=>scaled(300,900,p,()=>callScreen(0,0,520,{name:'RAHUL',sub:'Phone A'})));
  inAt(t,A.spam-.3,p=>scaled(780,900,p,()=>callScreen(0,0,520,{name:'INSURANCE SPAM',nameCol:'#F87171',sub:'Phone B'})));
  inAt(t,a+.4,p=>label(540,1340,'SAME NUMBER',{size:56,col:C.gold,fg:C.navy,a:clamp(p)}));headline(t,'WHO\'S RIGHT?',a+.05,{y:300,col:C.gold,fg:C.navy,size:110});}
function sRule(t,a,b){bgStudio('#DCFCE7','#86EFAC');inAt(t,A.november-.3,p=>scaled(300,850,p,()=>{ctx.fillStyle='#fff';rr(-160,-170,320,340,26);ctx.fill();ctx.fillStyle=K.spam;rr(-160,-170,320,100,26);ctx.fill();ctx.fillRect(-160,-100,320,30);
    ctx.font='54px Anton';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('NOV',0,-118);ctx.font='150px Anton';ctx.fillStyle=C.navy;ctx.fillText('1',0,50);}));
  inAt(t,A.show-.3,p=>{ctx.globalAlpha=clamp(p);tower(790,1080,260,K.sim);waves(790,710,40,t,'rgba(22,163,74,');ctx.globalAlpha=1;});
  inAt(t,A.show+.4,p=>label(790,1200,'4G + 5G CALLS',{size:52,col:K.sim,fg:'#fff',a:clamp(p)}));
  note(540,1330,'DoT order to all mobile operators, 13 Oct 2026',{size:28});headline(t,'NEW RULE',a+.05,{y:300,col:K.sim,fg:'#fff',size:120});}
function sCnap(t,a,b){bgStudio('#F0FDF4','#BBF7D0');inAt(t,A.app-.3,p=>scaled(270,800,p,()=>{label(0,0,'NO APP',{size:60,col:C.navy});cross(0,140,60,1);}));
  inAt(t,A.records-.3,p=>scaled(720,900,p,()=>paper(0,0,380,460,.04,6,'VERIFIED')));
  inAt(t,A.sim-.2,p=>scaled(560,1190,p,()=>simCard(0,0,170,'#F8FAFC',-.15)));
  headline(t,t<A.cnap+.3?'CNAP':'CALLING NAME\nPRESENTATION',a+.05,{y:t<A.cnap+.3?300:280,col:K.sim,fg:'#fff',size:t<A.cnap+.3?130:90});}
function sSwap(t,a,b){bgDark();tower(230,1100,280,'#38BDF8');tower(850,1100,280,K.sim);label(230,1200,'CALLER\'S NETWORK',{size:34,col:'#38BDF8',fg:C.navy});label(850,1200,'YOUR NETWORK',{size:34,col:K.sim,fg:'#fff'});
  const q=clamp(prog(t,A.shared-.2,1.2));if(t<A.kept)label(lerp(300,780,q),760,'ANKIT SHARMA',{size:42,col:'#fff',fg:C.navy});
  if(t>A.kept-.1){const r=clamp(prog(t,A.kept-.1,.5));ctx.globalAlpha=1-r;label(780,760,'ANKIT SHARMA',{size:42,col:'#fff',fg:C.navy});ctx.globalAlpha=1;inAt(t,A.kept,p=>label(540,560,'NOT STORED AFTER THE CALL',{size:46,col:C.gold,fg:C.navy,a:clamp(p)}));}
  headline(t,'SHARED, NOT KEPT',a+.05,{y:300,col:'#38BDF8',fg:C.navy,size:100});}
function sTwist(t,a,b){studio(t,{zoom:1.05,dim:.1});photoHost(t,{x:760,y:770,sc:1.02,enter:a,poses:[[a,'point'],[A.calling-.4,'shrug']],exprs:[[a,'suspicious'],[A.whose,'surprised'],[A.calling,'smirk']]});
  inAt(t,A.whose-.2,p=>scaled(300,820,p,()=>{simCard(0,0,180);label(0,200,'SIM OWNER',{size:46,col:K.sim,fg:'#fff'});}));
  inAt(t,A.calling-.3,p=>scaled(300,1240,p,()=>{label(0,0,'≠ CALLER',{size:58,col:K.spam,fg:'#fff'});}));
  headline(t,t<A.whose-.3?'THE TWIST':'IT SHOWS WHOSE\nNAME THE SIM IS IN',t<A.whose-.3?a+.05:A.whose-.3,{y:280,col:C.red,size:t<A.whose-.3?110:84});}
function sDad(t,a,b){bgStudio('#FEF3C7','#FCD34D');inAt(t,a+.05,p=>scaled(250,1050,p,()=>{figure(0,0,300,'#0891B2');phone(80,-330,150,{rot:.2});}));inAt(t,a+.3,p=>label(250,1250,'YOU',{size:48,col:'#0891B2',fg:'#fff',a:clamp(p)}));
  inAt(t,A.dad-.2,p=>scaled(720,880,p,()=>callScreen(0,0,560,{name:'RAJESH KUMAR',sub:'Incoming call',tag:'(your dad)',ring:1,t})));
  inAt(t,A.see-.2,p=>label(720,1320,'FRIEND SEES: DAD?!',{size:46,col:C.navy,fg:'#fff',a:clamp(p)}));headline(t,'SIM IN DAD\'S NAME?',a+.05,{y:300,col:'#B45309',fg:'#fff',size:96});}
function sScam(t,a,b){bgDark();inAt(t,a+.05,p=>scaled(540,860,p,()=>callScreen(0,0,620,{name:'SURESH VERMA',sub:'Incoming call',ring:1,t})));
  inAt(t,A.real-.2,p=>label(540,1270,'REAL NAME. WRONG PERSON.',{size:50,col:C.gold,fg:C.navy,a:clamp(p)}));
  inAt(t,A.trust-.2,p=>label(540,1380,'NAME ≠ PROOF',{size:60,col:K.spam,fg:'#fff',a:clamp(p)}));headline(t,'SCAM ALERT',a+.05,{y:300,col:K.spam,fg:'#fff',size:120});}
function sPayoff(t,a,b){studio(t,{zoom:lerp(1.03,1.1,eIO(prog(t,a,b-a)))});photoHost(t,{x:540,y:740,sc:1.1,enter:a,poses:[[a,'explain'],[A.crowd2-.3,'explainWide']],exprs:[[a,'happy'],[A.crowd2-.3,'excited']]});
  if(t<A.crowd2-.4)headline(t,'NEXT TIME A\nNAME POPS UP...',a+.05,{y:270,size:90,col:C.navy});else headline(t,'THE CROWD?\nOR THE SIM?',A.crowd2-.4,{y:270,col:C.gold,fg:C.navy,size:100});dust(t,'rgba(255,220,140,.7)',40);}
