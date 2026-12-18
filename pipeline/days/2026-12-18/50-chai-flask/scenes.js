// ---------- reel 50: the chai flask (Dewar 1892, conduction/convection/radiation, vacuum gap, silvering, Thermos 1904 twist, neck heat loss) ----------
const K={steel:'#94A3B8',steelD:'#475569',hot:'#F97316',cold:'#38BDF8',tea:'#B45309',silver:'#E2E8F0'};
const aw=(w,li,last=0)=>{let r=null;for(const x of WORDS)if(x[3]===li&&norm(x[0])===norm(w)){r=x[1];if(!last)return r;}if(r!==null)return r;console.error('anchor missing',w,li);return LS(li);};
function steam(x,y,t,n=3,col='rgba(255,255,255,'){for(let k=0;k<n;k++){const ph=(t*.7+k/n)%1;ctx.strokeStyle=col+(.7*(1-ph))+')';ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(x-30+k*30,y-ph*160);ctx.quadraticCurveTo(x+k*30,y-60-ph*160,x-30+k*30,y-120-ph*160);ctx.stroke();}}
function flask(x,y,s,t,{cut=0,silver=0,vac=0,neckGlow=0,hot=1}={}){ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  ctx.fillStyle=K.steelD;rr(-150,-330,300,660,60);ctx.fill();ctx.fillStyle=K.steel;rr(-140,-320,280,640,55);ctx.fill();
  ctx.fillStyle='#334155';rr(-95,-410,190,100,20);ctx.fill();// lid
  if(cut){ctx.fillStyle='#F8FAFC';rr(-128,-300,256,600,48);ctx.fill();// gap
    if(!vac){for(let i=0;i<26;i++){const gx=(i%2?1:-1)*(116+6*Math.sin(t*6+i)),gy=-280+i*22+4*Math.cos(t*5+i);ctx.fillStyle='#64748B';ctx.beginPath();ctx.arc(gx,gy,5,0,7);ctx.fill();}}
    ctx.fillStyle=silver?`rgba(203,213,225,1)`:'#CBD5E1';rr(-106,-290,212,580,40);ctx.fill();
    if(silver){const g=ctx.createLinearGradient(-106,0,106,0);g.addColorStop(0,'#F1F5F9');g.addColorStop(.5,'#94A3B8');g.addColorStop(1,'#F8FAFC');ctx.globalAlpha=silver;ctx.fillStyle=g;rr(-106,-290,212,580,40);ctx.fill();ctx.globalAlpha=1;}
    ctx.fillStyle=hot?K.tea:K.cold;rr(-92,-200,184,476,30);ctx.fill();}
  if(neckGlow>0){const g=ctx.createRadialGradient(0,-330,10,0,-330,200);g.addColorStop(0,`rgba(239,68,68,${.8*neckGlow})`);g.addColorStop(1,'rgba(239,68,68,0)');ctx.fillStyle=g;ctx.fillRect(-220,-560,440,400);}
  ctx.restore();}
function hand(x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle='#E0AC69';rr(-50,-20,100,110,30);ctx.fill();for(let i=0;i<4;i++){rr(-48+i*25,-90,22,80,11);ctx.fill();}rr(40,0,60,26,13);ctx.fill();ctx.restore();}
function arrowLine(x0,y0,x1,y1,col,lw=10){ctx.save();ctx.strokeStyle=col;ctx.fillStyle=col;ctx.lineWidth=lw;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();const an=Math.atan2(y1-y0,x1-x0);ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x1-30*Math.cos(an-.5),y1-30*Math.sin(an-.5));ctx.lineTo(x1-30*Math.cos(an+.5),y1-30*Math.sin(an+.5));ctx.fill();ctx.restore();}
function buildScenes(){A={};
  A.never0=aw('never',0);A.penny0=aw('penny',0);
  A.tea1=aw('tea',1);A.gases1=aw('gases',1);A.boil1=aw('boiling',1);
  A.touch2=aw('touch',2);A.air2=aw('air',2);A.rays2=aw('rays',2);
  A.inside3=aw('inside',3);A.pumped3=aw('pumped',3);
  A.nothing4=aw('nothing',4);A.across4=aw('across',4);
  A.silver5=aw('silver',5);A.mirror5=aw('mirror',5);A.bounce5=aw('bounce',5);
  A.twist=aw('twist',6);A.patent6=aw('patented',6);A.german6=aw('german',6);A.thermos6=aw('thermos',6);
  A.court7=aw('court',7);A.lost7=aw('lost',7);
  A.cool8=aw('cool',8);A.weak8=aw('weak',8);A.neck8=aw('neck',8);A.vac8=aw('vacuum',8);
  A.full9=aw('full',9);A.tight9=aw('tight',9);A.free9=aw('free',9);
  buildFromLines([sHook,sLab,sThree,sBottle,sNoAir,sSilver,sTwist,sCourt,sNeck,sPayoff],[1,0,0,0,0,0,1,0,0,1]);}
function sHook(t,a,b){bgStudio('#FFEDD5','#FDBA74');flask(280,880,.8,t);steam(280,520,t,3,'rgba(120,53,15,');
  photoHost(t,{x:820,y:780,sc:.8,poses:[[0,'point'],[A.never0,'shrug']],exprs:[[0,'serious'],[A.never0,'surprised']]});
  inAt(t,A.never0-.1,p=>scaled(300,1210,p,()=>bigText(0,0,'EARNED: 0',90,C.red,{stroke:'#fff'})));
  inAt(t,A.penny0-.1,p=>scaled(300,1300,p,()=>label(0,0,'NOT A SINGLE PENNY',{size:36,col:C.navy,fg:'#fff'})));
  headline(t,'YOUR CHAI FLASK',.05,{y:280,size:104,col:C.navy});}
function sLab(t,a,b){bgDark();ctx.fillStyle='rgba(56,189,248,.25)';ctx.beginPath();ctx.moveTo(380,800);ctx.lineTo(700,800);ctx.lineTo(760,1250);ctx.lineTo(320,1250);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=8;ctx.stroke();
  ctx.fillStyle=K.cold;ctx.fillRect(330,1050,420,190);const bo=t>A.boil1-.3;for(let i=0;i<10;i++){const ph=(t*1.2+i/10)%1;ctx.fillStyle=`rgba(186,230,253,${bo?.8*(1-ph):.2})`;ctx.beginPath();ctx.arc(380+i*35,1040-ph*(bo?420:60),10+6*ph,0,7);ctx.fill();}
  inAt(t,A.tea1-.1,p=>{scaled(830,620,p,()=>label(0,0,'NOT TEA',{size:44,col:C.red,fg:'#fff'}));});
  inAt(t,A.gases1-.1,p=>scaled(540,640,p,()=>label(0,0,'LIQUID OXYGEN: −183 °C',{size:42,col:K.cold,fg:C.navy})));
  inAt(t,A.boil1-.1,p=>scaled(540,1360,p,()=>label(0,0,'BOILS AWAY IN ROOM HEAT',{size:42,col:'#fff',fg:C.navy})));
  headline(t,'LONDON LAB, 1892',a+.05,{y:300,col:K.cold,fg:C.navy,size:104});}
function sThree(t,a,b){bgStudio('#FFF7ED','#FED7AA');
  inAt(t,A.touch2-.15,p=>scaled(220,850,p,()=>{hand(0,40,1.6);label(0,-170,'TOUCH',{size:44,col:C.navy,fg:'#fff'});label(0,200,'CONDUCTION',{size:30,col:K.hot,fg:'#fff'});}));
  inAt(t,A.air2-.15,p=>scaled(540,850,p,()=>{for(let k=0;k<3;k++){ctx.strokeStyle=K.cold;ctx.lineWidth=10;ctx.beginPath();for(let x=-90;x<=90;x+=6)ctx.lineTo(x,-40+k*40+12*Math.sin(x/20+t*6));ctx.stroke();}label(0,-170,'MOVING AIR',{size:40,col:C.navy,fg:'#fff'});label(0,200,'CONVECTION',{size:30,col:K.hot,fg:'#fff'});}));
  inAt(t,A.rays2-.15,p=>scaled(860,850,p,()=>{ctx.fillStyle=K.hot;ctx.beginPath();ctx.arc(0,0,44,0,7);ctx.fill();for(let k=0;k<8;k++){const an=k*Math.PI/4+t;ctx.strokeStyle=K.hot;ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(Math.cos(an)*60,Math.sin(an)*60);ctx.lineTo(Math.cos(an)*100,Math.sin(an)*100);ctx.stroke();}label(0,-170,'GLOWING RAYS',{size:38,col:C.navy,fg:'#fff'});label(0,200,'RADIATION',{size:30,col:K.hot,fg:'#fff'});}));
  headline(t,'3 WAYS HEAT SNEAKS',a+.05,{y:300,col:K.hot,fg:'#fff',size:100});}
function sBottle(t,a,b){bgDark();const vac=t>A.pumped3+.8;flask(540,920,1.05,t,{cut:1,vac});
  if(t>A.pumped3-.2&&!vac){for(let i=0;i<4;i++){const ph=(t*1.5+i/4)%1;ctx.fillStyle=`rgba(148,163,184,${1-ph})`;ctx.beginPath();ctx.arc(540+i*10,560-ph*200,8,0,7);ctx.fill();}}
  inAt(t,A.inside3-.1,p=>scaled(860,620,p,()=>label(0,0,'BOTTLE IN A BOTTLE',{size:38,col:'#fff',fg:C.navy})));
  inAt(t,A.pumped3-.1,p=>scaled(540,1400,p,()=>label(0,0,'AIR PUMPED OUT = VACUUM',{size:42,col:C.gold,fg:C.navy})));
  headline(t,"DEWAR'S TRICK",a+.05,{y:300,col:C.gold,fg:C.navy,size:116});}
function sNoAir(t,a,b){bgDark();flask(540,920,1.05,t,{cut:1,vac:1});
  [[-1,760],[1,1000]].forEach(([sd,y],i)=>{const p=clamp(prog(t,A.nothing4-.3+i*.3,.6));arrowLine(540+sd*420,y,540+sd*lerp(420,175,p),y,K.hot,12);if(p>=1)cross(540+sd*230,y,34,clamp(prog(t,A.nothing4+.3+i*.3,.3)));});
  inAt(t,A.nothing4-.1,p=>scaled(540,1420,p,()=>label(0,0,'NO AIR, NO HEAT HIGHWAY',{size:42,col:'#fff',fg:C.navy})));
  headline(t,'EMPTY GAP',a+.05,{y:300,col:K.cold,fg:C.navy,size:120});}
function sSilver(t,a,b){bgDark();const sv=clamp(prog(t,A.silver5-.2,.6));flask(540,920,1.05,t,{cut:1,vac:1,silver:sv});
  if(t>A.bounce5-.2){for(let i=0;i<3;i++){const ph=(t*1.2+i/3)%1;const x=ph<.5?lerp(560,640,ph*2):lerp(640,560,(ph-.5)*2);ctx.fillStyle=K.hot;ctx.beginPath();ctx.arc(x,800+i*120,12,0,7);ctx.fill();}}
  inAt(t,A.silver5-.1,p=>scaled(860,600,p,()=>label(0,0,'SILVER WALLS',{size:44,col:K.silver,fg:C.navy})));
  inAt(t,A.bounce5-.1,p=>scaled(540,1420,p,()=>label(0,0,'HEAT BOUNCES BACK IN',{size:44,col:K.hot,fg:'#fff'})));
  headline(t,'A MIRROR INSIDE',a+.05,{y:300,col:K.silver,fg:C.navy,size:112});}
function sTwist(t,a,b){studio(t,{zoom:1.05,dim:.15});photoHost(t,{x:810,y:780,sc:1.0,enter:a,poses:[[a,'point'],[A.thermos6-.3,'shrug']],exprs:[[a,'suspicious'],[A.thermos6,'surprised']]});
  [['NO PATENT',A.patent6,C.red,'#fff'],['1904: 2 GERMAN GLASSBLOWERS',A.german6,'#fff',C.navy],['NAMED IT "THERMOS"',A.thermos6,C.gold,C.navy]].forEach((r,i)=>inAt(t,r[1]-.1,p=>scaled(300,760+i*160,p,()=>label(0,0,r[0],{size:i===1?30:42,col:r[2],fg:r[3]}))));
  headline(t,'THE TWIST',a+.05,{y:280,col:C.red,fg:'#fff',size:110});}
function sCourt(t,a,b){bgStudio('#F1F5F9','#CBD5E1');ctx.fillStyle='#78350F';rr(200,1000,680,70,12);ctx.fill();ctx.fillRect(500,1070,80,180);
  const sw=Math.max(0,Math.sin(clamp(prog(t,A.lost7-.4,.4))*Math.PI));ctx.save();ctx.translate(700,880);ctx.rotate(-.9+sw*.9);ctx.fillStyle='#92400E';rr(-20,-20,240,40,10);ctx.fill();rr(200,-70,90,140,20);ctx.fill();ctx.restore();
  inAt(t,A.court7-.1,p=>scaled(380,720,p,()=>label(0,0,'DEWAR GOES TO COURT',{size:42,col:C.navy,fg:'#fff'})));
  inAt(t,A.lost7-.05,p=>{shake(t,A.lost7,.3,14);scaled(540,1360,p,()=>bigText(0,0,'LOST',160,C.red,{stroke:'#fff'}));});
  headline(t,'THE VERDICT',a+.05,{y:300,col:C.navy,fg:'#fff',size:116});}
function sNeck(t,a,b){bgDark();const ng=clamp(prog(t,A.neck8-.3,.6));flask(540,960,1.0,t,{cut:1,vac:1,silver:1,neckGlow:ng});if(ng>0)steam(540,520,t,3,'rgba(249,115,22,');
  inAt(t,A.cool8-.1,p=>scaled(540,640,p,()=>label(0,0,'COLD BY EVENING?',{size:44,col:K.cold,fg:C.navy})));
  inAt(t,A.neck8-.1,p=>scaled(830,500,p,()=>label(0,0,'NECK + LID',{size:44,col:C.red,fg:'#fff'})));
  inAt(t,A.vac8-.1,p=>scaled(540,1420,p,()=>label(0,0,'NO VACUUM HERE',{size:44,col:'#fff',fg:C.navy})));
  headline(t,'THE WEAK SPOT',a+.05,{y:300,col:C.red,fg:'#fff',size:116});}
function sPayoff(t,a,b){studio(t,{zoom:lerp(1.03,1.1,eIO(prog(t,a,b-a)))});photoHost(t,{x:800,y:760,sc:1.05,enter:a,poses:[[a,'explain'],[A.free9-.4,'point']],exprs:[[a,'happy'],[A.free9,'smirk']]});
  flask(270,960,.7,t);steam(270,660,t);
  inAt(t,A.full9-.1,p=>scaled(270,470,p,()=>label(0,0,'FILL IT FULL',{size:40,col:'#fff',fg:C.navy})));
  inAt(t,A.tight9-.1,p=>scaled(270,560,p,()=>label(0,0,'CLOSE IT TIGHT',{size:40,col:'#fff',fg:C.navy})));
  inAt(t,A.free9-.1,p=>scaled(300,1260,p,()=>bigText(0,0,'HOT CHAI, FREE',66,K.hot,{stroke:'#fff'})));
  headline(t,'THANK DEWAR',a+.05,{y:280,col:K.hot,fg:'#fff',size:116});}
