// ---------- reel 23: Is your phone listening to you? ----------
const K={ad:'#F97316',mic:'#EF4444',ok:'#22C55E',blue:'#38BDF8'};
function shoe(x,y,s,col=K.ad){ctx.save();ctx.translate(x,y);ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(-s,s*.2);ctx.lineTo(-s*.9,-s*.45);ctx.lineTo(-s*.3,-s*.45);ctx.quadraticCurveTo(0,-s*.05,s*.8,0);ctx.quadraticCurveTo(s*1.05,s*.1,s,s*.3);ctx.closePath();ctx.fill();
  ctx.fillStyle='#fff';ctx.fillRect(-s,s*.2,s*2,s*.18);ctx.strokeStyle='#fff';ctx.lineWidth=s*.05;for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(-s*.55+i*s*.15,-s*.35);ctx.lineTo(-s*.4+i*s*.15,-s*.2);ctx.stroke();}ctx.restore();}
function mic(x,y,s,col=K.mic){ctx.save();ctx.translate(x,y);ctx.fillStyle=col;rr(-s*.3,-s,s*.6,s*1.2,s*.3);ctx.fill();ctx.strokeStyle=col;ctx.lineWidth=s*.1;ctx.beginPath();ctx.arc(0,-s*.1,s*.5,.1*Math.PI,.9*Math.PI);ctx.stroke();ctx.beginPath();ctx.moveTo(0,s*.4);ctx.lineTo(0,s*.7);ctx.moveTo(-s*.3,s*.7);ctx.lineTo(s*.3,s*.7);ctx.stroke();ctx.restore();}
function wifi(x,y,s,col=K.blue){ctx.save();ctx.strokeStyle=col;ctx.lineWidth=s*.12;ctx.lineCap='round';for(let i=1;i<=3;i++){ctx.beginPath();ctx.arc(x,y,s*i*.33,-.75*Math.PI,-.25*Math.PI);ctx.stroke();}ctx.fillStyle=col;ctx.beginPath();ctx.arc(x,y,s*.09,0,7);ctx.fill();ctx.restore();}
function pin(x,y,s,col=C.red){ctx.save();ctx.translate(x,y);ctx.fillStyle=col;ctx.beginPath();ctx.arc(0,-s,s*.6,Math.PI*.85,Math.PI*.15);ctx.lineTo(0,0);ctx.closePath();ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(0,-s,s*.25,0,7);ctx.fill();ctx.restore();}
function person(x,y,s,col){ctx.save();ctx.fillStyle=col;ctx.beginPath();ctx.arc(x,y-s*.55,s*.32,0,7);ctx.fill();rr(x-s*.45,y-s*.15,s*.9,s*.75,s*.3);ctx.fill();ctx.restore();}
function buildScenes(){A={};
  A.shoes=at('shoes');A.ad=at('ad');A.listen=at('listening');A.tested=at('tested');A.seventeen=at('seventeen');A.mic=at('mic');A.screens=at("screens");
  A.pitch=at('pitch');A.voice=at('voice');A.google=at('google');A.listen2=at('listen',0,wi('company'));A.twist=at('twist');A.voice2=at('voice',1);
  A.loc=at('location');A.wifi=at('wifi');A.friend=at('friend');A.shoes2=at('shoes',1);A.likes=at('likes');A.searches=at('searches');A.word=at('word');
  A.dot=at('dot');A.on=at('on',0,wi('mic',1));A.probably=at('probably');A.well=at('well');
  buildFromLines([sHook,sTested,sApps,sNoMic,sPitch,sDropped,sTwist,sGraph,sProfile,sDot,sPayoff],[1,0,0,0,0,0,1,0,0,0,1]);}
function sHook(t,a,b){studio(t,{zoom:lerp(1.12,1.03,eIO(prog(t,a,b-a)))});photoHost(t,{x:770,y:760,sc:1.05,poses:[[0,'point'],[A.listen-.6,'shrug']],exprs:[[0,'suspicious'],[A.listen-.4,'surprised']]});
  inAt(t,A.ad-.3,p=>scaled(290,960,p,()=>{phone(0,0,520,{});ctx.fillStyle='#fff';rr(-115,-150,230,220,20);ctx.fill();shoe(0,-50,80);ctx.font='38px Anton';ctx.fillStyle=K.ad;ctx.textAlign='center';ctx.fillText('SALE 40%',0,40);}));
  inAt(t,A.listen-.4,p=>scaled(290,1290,p,()=>{mic(0,0,70);bigText(80,-60,'?',110,C.gold,{stroke:'#0B0D1E'});}));
  headline(t,t<A.ad-.3?'YOU SAID "SHOES"...':'IS YOUR PHONE\nLISTENING?',t<A.ad-.3?.05:A.ad-.3,{y:270,size:94,col:t<A.ad-.3?C.navy:C.red});dust(t);}
function sTested(t,a,b){bgStudio('#EDE9FE','#C4B5FD');paper(540,900,600,640,-.03,0);ctx.font='50px Anton';ctx.textAlign='left';ctx.fillStyle=C.navy;['MIC ON?','AUDIO SENT?','SCREEN SENT?'].forEach((s,i)=>{inAt(t,a+.3+i*.4,p=>{ctx.globalAlpha=clamp(p);ctx.fillStyle=C.navy;ctx.fillText(s,320,760+i*140);ctx.strokeStyle=C.navy;ctx.lineWidth=5;ctx.strokeRect(660,715+i*140,60,60);ctx.globalAlpha=1;});});
  headline(t,'SO THEY\nTESTED IT',a+.05,{y:290,col:'#6D28D9',fg:'#fff',size:100});}
function sApps(t,a,b){bgDark();const n=Math.floor(clamp(prog(t,a+.2,b-a-.6))*48);const cols=['#38BDF8','#F97316','#22C55E','#EAB308','#EC4899','#8B5CF6'];
  for(let i=0;i<n;i++){const x=150+(i%8)*112,y=620+Math.floor(i/8)*112;ctx.fillStyle=cols[i%6];rr(x,y,90,90,22);ctx.fill();}
  counter(540,1330,0,17260,t,A.seventeen-.6,1.4,v=>Math.round(v).toLocaleString('en-IN')+' APPS',120,C.gold,{stroke:'#0B0D1E'});
  note(540,520,'Northeastern University study, 2018 (Android)',{size:28,col:'rgba(255,255,255,.75)'});headline(t,'THE TEST',a+.05,{y:300,col:'#0369A1',fg:'#fff',size:110});}
function sNoMic(t,a,b){bgStudio('#F1F5F9','#CBD5E1');mic(300,850,120,'#64748B');inAt(t,A.mic,p=>tick(300,1080,70,clamp(p)));
  inAt(t,A.mic+.4,p=>label(300,1250,'MIC: CLEAN',{size:52,col:K.ok,fg:'#fff',a:clamp(p)}));
  inAt(t,A.screens-.8,p=>scaled(790,900,p,()=>{phone(0,0,420,{});ctx.fillStyle=K.mic;ctx.beginPath();ctx.arc(0,-60,40,0,7);ctx.fill();ctx.strokeStyle=K.mic;ctx.lineWidth=8;ctx.beginPath();ctx.arc(0,-60,60,0,7);ctx.stroke();}));
  if(t>A.screens){const q=((t-A.screens)*.8)%1;ctx.font='60px Anton';ctx.fillStyle=`rgba(239,68,68,${1-q})`;ctx.textAlign='center';ctx.fillText('➜',lerp(880,1040,q),lerp(800,620,q));}
  inAt(t,A.screens+.2,p=>label(790,1250,'SCREENS SENT OUT',{size:52,col:K.mic,fg:'#fff',a:clamp(p)}));headline(t,'WHAT THEY FOUND',a+.05,{y:300,col:C.navy,size:100});}
function sPitch(t,a,b){bgDark();inAt(t,a+.1,p=>scaled(540,930,p,()=>{ctx.fillStyle='#fff';rr(-400,-280,800,560,24);ctx.fill();ctx.fillStyle=C.navy;ctx.fillRect(-400,-280,800,110);ctx.font='64px Anton';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('"ACTIVE LISTENING"',0,-225);
    mic(-200,60,110,K.mic);ctx.font='60px Anton';ctx.fillStyle=C.navy;ctx.fillText('➜',-20,60);ctx.fillStyle=K.ad;rr(60,-30,260,180,20);ctx.fill();ctx.fillStyle='#fff';ctx.font='56px Anton';ctx.fillText('ADS',190,60);}));
  inAt(t,A.voice-.2,p=>label(540,1290,'TARGET ADS BY YOUR VOICE?',{size:52,col:C.gold,fg:C.navy,a:clamp(p)}));
  note(540,540,'Marketing deck reported by 404 Media, 2024',{size:28,col:'rgba(255,255,255,.75)'});headline(t,'A SALES PITCH',a+.05,{y:300,col:C.red,fg:'#fff',size:104});}
function sDropped(t,a,b){bgStudio('#FEE2E2','#FCA5A5');inAt(t,a+.05,p=>scaled(540,800,p,()=>{ctx.fillStyle='#fff';rr(-300,-130,600,260,26);ctx.fill();ctx.font='64px Anton';ctx.fillStyle=C.navy;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('AD PARTNER',0,0);}));
  inAt(t,A.google+.3,p=>cross(540,800,150,clamp(p)));
  inAt(t,A.listen2-.8,p=>scaled(540,1180,p,()=>bubble(0,0,560,140,'"WE DON\'T LISTEN"',{size:56,col:'#fff'})));
  headline(t,'DROPPED',a+.05,{y:300,col:C.red,fg:'#fff',size:110});}
function sTwist(t,a,b){studio(t,{zoom:1.05,dim:.1});photoHost(t,{x:760,y:770,sc:1.02,enter:a,poses:[[a,'point'],[A.voice2-.3,'shrug']],exprs:[[a,'suspicious'],[A.voice2-.3,'smirk']]});
  inAt(t,A.voice2-.4,p=>scaled(300,860,p,()=>{mic(0,0,90,'#64748B');cross(0,-20,90,1);}));
  headline(t,t<A.voice2-.5?'THE TWIST':'THEY DON\'T NEED\nYOUR VOICE',t<A.voice2-.5?a+.05:A.voice2-.5,{y:280,col:C.red,size:96});}
function sGraph(t,a,b){bgStudio('#E0F2FE','#93C5FD');person(300,1050,170,C.navy);inAt(t,A.loc-.2,p=>scaled(300,760,p,()=>pin(0,0,90)));inAt(t,A.loc+.3,p=>label(300,1250,'YOU',{size:50,col:C.navy,a:clamp(p)}));
  inAt(t,A.wifi-.3,p=>{ctx.globalAlpha=clamp(p);wifi(540,860,150);ctx.globalAlpha=1;});
  inAt(t,A.friend-.2,p=>scaled(790,1050,p,()=>person(0,0,170,'#7C3AED')));inAt(t,A.friend,p=>label(790,1250,'FRIEND',{size:50,col:'#7C3AED',fg:'#fff',a:clamp(p)}));
  if(t>A.wifi){ctx.strokeStyle='rgba(15,27,45,.5)';ctx.setLineDash([14,12]);ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(380,960);ctx.lineTo(lerp(380,710,clamp(prog(t,A.wifi,.6))),960);ctx.stroke();ctx.setLineDash([]);}
  inAt(t,A.shoes2-.4,p=>scaled(790,730,p,()=>{ctx.fillStyle='#fff';rr(-190,-55,380,110,55);ctx.fill();ctx.font='48px Anton';ctx.fillStyle=C.navy;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('🔍 shoes',0,0);}));
  headline(t,'THE REAL SPY',a+.05,{y:300,col:'#0369A1',fg:'#fff',size:104});}
function sProfile(t,a,b){bgDark();ctx.fillStyle='#1E293B';rr(240,540,600,640,30);ctx.fill();person(540,760,150,'#94A3B8');
  [['LIKES',A.likes],['SEARCHES',A.searches]].forEach((c,i)=>inAt(t,c[1]-.2,p=>label(540,980+i*110,c[0],{size:54,col:i?K.blue:K.ad,fg:'#fff',a:clamp(p)})));
  inAt(t,A.word-1,p=>scaled(540,1330,p,()=>label(0,0,'AD PREDICTED ✓',{size:60,col:C.gold,fg:C.navy})));
  headline(t,'YOUR AD PROFILE',a+.05,{y:300,col:K.ad,fg:'#fff',size:100});}
function sDot(t,a,b){bgStudio('#FEF3C7','#FCD34D');const z=lerp(1,1.15,eOut(prog(t,a,1)));scaled(540,1000,z,()=>{phone(0,0,700,{});ctx.fillStyle='#000';rr(-80,-340,160,32,16);ctx.fill();
   const on=t>A.dot-.2;if(on){ctx.fillStyle='#F59E0B';ctx.beginPath();ctx.arc(130,-324,14,0,7);ctx.fill();ctx.fillStyle='#22C55E';ctx.beginPath();ctx.arc(95,-324,14,0,7);ctx.fill();ctx.strokeStyle='rgba(245,158,11,.8)';ctx.lineWidth=5;ctx.beginPath();ctx.arc(112,-324,50+10*Math.sin(t*8),0,7);ctx.stroke();}});
  inAt(t,A.on-.3,p=>label(540,1360,'DOT = MIC ON NOW',{size:60,col:C.navy,a:clamp(p)}));
  note(540,520,'iPhone: orange dot. Android: green mic icon.',{size:28});headline(t,'CHECK THIS',a+.05,{y:300,col:'#B45309',fg:'#fff',size:110});}
function sPayoff(t,a,b){studio(t,{zoom:lerp(1.03,1.1,eIO(prog(t,a,b-a)))});photoHost(t,{x:540,y:740,sc:1.1,enter:a,poses:[[a,'explain'],[A.well-1.2,'explainWide']],exprs:[[a,'happy'],[A.well-1.2,'smirk']]});
  if(t<A.well-1.3)headline(t,'PROBABLY NOT\nLISTENING',a+.05,{y:270,size:94,col:C.navy});else headline(t,'IT JUST KNOWS\nYOU TOO WELL',A.well-1.3,{y:270,col:C.gold,fg:C.navy,size:94});dust(t,'rgba(255,220,140,.7)',40);}
