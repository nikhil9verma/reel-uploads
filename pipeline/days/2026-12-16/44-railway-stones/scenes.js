// ---------- reel 44: why railway tracks sit on stones (and the bullet train that has none) ----------
const K={stone:'#94A3B8',stoneD:'#64748B',stoneL:'#CBD5E1',rail:'#475569',railL:'#E2E8F0',sleeper:'#A8A29E',soil:'#78350F',soilL:'#A16207',mud:'#57534E',slab:'#D6D3D1',cam:'#78716C',train:'#2563EB',trainL:'#93C5FD',rain:'#60A5FA',ok:'#22C55E',bad:'#EF4444'};
const aw=(w,li,last=0)=>{let r=null;for(const x of WORDS)if(x[3]===li&&norm(x[0])===norm(w)){r=x[1];if(!last)return r;}if(r!==null)return r;console.error('anchor missing',w,li);return LS(li);};
function stone(x,y,s,seed,{round=0,col=K.stone}={}){ctx.save();ctx.translate(x,y);ctx.fillStyle=col;ctx.beginPath();
  if(round){ctx.ellipse(0,0,s*.55,s*.42,seed,0,7);}else{const n=5+Math.floor(rand(seed)*3);for(let i=0;i<n;i++){const a=i/n*Math.PI*2+rand(seed+i)*.5,r=s*(.38+rand(seed*3+i)*.25);i?ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r):ctx.moveTo(Math.cos(a)*r,Math.sin(a)*r);}ctx.closePath();}
  ctx.fill();ctx.strokeStyle='rgba(15,23,42,.35)';ctx.lineWidth=2;ctx.stroke();ctx.fillStyle='rgba(255,255,255,.25)';ctx.beginPath();ctx.arc(-s*.12,-s*.12,s*.1,0,7);ctx.fill();ctx.restore();}
function ballastBed(x0,x1,y0,y1,s,seed=1){for(let y=y0;y<y1;y+=s*.55)for(let x=x0;x<x1;x+=s*.6){const k=Math.floor(x*7+y*13+seed);stone(x+rand(k)*s*.3,y+rand(k+5)*s*.2,s*(.8+rand(k+9)*.4),k,{col:[K.stone,K.stoneD,K.stoneL][k%3]});}}
// side view track: rails over sleepers over stones
function trackSide(y,t,{scroll=0,stones=1}={}){if(stones){ctx.fillStyle=K.soil;ctx.fillRect(0,y+60,W,200);ballastBed(-40,W+40,y+10,y+120,40,3);}
  for(let i=-1;i<9;i++){const x=((i*150-scroll)%1200+1200)%1200-60;ctx.fillStyle=K.sleeper;rr(x,y-10,110,40,6);ctx.fill();}
  ctx.fillStyle=K.rail;ctx.fillRect(0,y-40,W,30);ctx.fillStyle=K.railL;ctx.fillRect(0,y-40,W,8);}
function train(x,y,s,t){ctx.save();ctx.translate(x,y);ctx.fillStyle=K.train;rr(-s*.6,-s*.42,s*1.2,s*.38,s*.06);ctx.fill();ctx.fillStyle=K.trainL;for(let i=0;i<5;i++){rr(-s*.52+i*s*.21,-s*.36,s*.15,s*.12,s*.02);ctx.fill();}
  ctx.fillStyle='#FACC15';ctx.fillRect(-s*.6,-s*.17,s*1.2,s*.04);ctx.fillStyle='#111827';[-.4,-.25,.25,.4].forEach(px=>{ctx.beginPath();ctx.arc(s*px,-s*.02,s*.06,0,7);ctx.fill();});ctx.restore();}
function bulletNose(x,y,s){ctx.save();ctx.translate(x,y);ctx.fillStyle='#F8FAFC';ctx.beginPath();ctx.moveTo(-s*.6,-s*.38);ctx.lineTo(s*.25,-s*.38);ctx.quadraticCurveTo(s*.65,-s*.3,s*.7,-s*.04);ctx.lineTo(-s*.6,-s*.04);ctx.closePath();ctx.fill();
  ctx.fillStyle='#1D4ED8';ctx.fillRect(-s*.6,-s*.14,s*1.25,s*.04);ctx.fillStyle='#0F172A';ctx.beginPath();ctx.moveTo(s*.2,-s*.34);ctx.quadraticCurveTo(s*.45,-s*.3,s*.5,-s*.2);ctx.lineTo(s*.2,-s*.2);ctx.closePath();ctx.fill();ctx.restore();}
function arrowD(x0,y0,x1,y1,col,w=14){ctx.save();ctx.strokeStyle=col;ctx.fillStyle=col;ctx.lineWidth=w;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();
  const a=Math.atan2(y1-y0,x1-x0);ctx.beginPath();ctx.moveTo(x1+Math.cos(a)*w*1.6,y1+Math.sin(a)*w*1.6);ctx.lineTo(x1+Math.cos(a+2.4)*w*2.2,y1+Math.sin(a+2.4)*w*2.2);ctx.lineTo(x1+Math.cos(a-2.4)*w*2.2,y1+Math.sin(a-2.4)*w*2.2);ctx.fill();ctx.restore();}
// cross-section: rail head on sleeper on ballast trapezoid
function crossSection(cx,y,p,t){ctx.fillStyle=K.soil;ctx.fillRect(0,y+260,W,260);ctx.fillStyle=K.soilL;ctx.fillRect(0,y+260,W,14);
  ctx.save();ctx.beginPath();ctx.moveTo(cx-420,y+262);ctx.lineTo(cx-300,y+30);ctx.lineTo(cx+300,y+30);ctx.lineTo(cx+420,y+262);ctx.closePath();ctx.clip();ballastBed(cx-430,cx+430,y+20,y+270,46,7);ctx.restore();
  ctx.fillStyle=K.sleeper;rr(cx-330,y-10,660,60,8);ctx.fill();
  [-190,190].forEach(dx=>{ctx.fillStyle=K.rail;ctx.fillRect(cx+dx-40,y-20,80,14);ctx.fillRect(cx+dx-10,y-110,20,92);rr(cx+dx-28,y-140,56,36,6);ctx.fill();});}
function buildScenes(){A={};
  A.millions=aw('millions',0);A.bullet0=aw('bullet',0);A.none=aw('none',0);
  A.why=aw('why',1);A.hard=aw('hard',1);A.rails1=aw('rails',1);
  A.sleepers=aw('sleepers',2);A.spread=aw('spread',2);A.ground=aw('ground',2);
  A.sharp3=aw('sharp',3);A.round=aw('round',3);A.lock=aw('lock',3);A.slide=aw('slide',3);
  A.monsoon=aw('monsoon',4);A.drains=aw('drains',4);A.mud=aw('mud',4);
  A.vibration=aw('vibration',5);A.machines=aw('machines',5);A.level=aw('level',5);
  A.twist=aw('twist',6);A.bullet6=aw('bullet',6);A.no6=aw('no',6);
  A.slabs7=aw('slabs',7);A.shinkansen=aw('shinkansen',7);A.jslab=aw('jslab',7);
  A.stones8=aw('stones',8);A.cost=aw('cost',8);A.put=aw('put',8);
  A.rubbish=aw('rubbish',9);A.track9=aw('track',9);
  buildFromLines([sHook,sLoad,sSpread,sSharp,sRain,sVibe,sTwist,sSlab,sCompare,sPayoff],[1,0,0,0,0,0,1,0,0,1]);}
function sHook(t,a,b){bgStudio('#E0F2FE','#FDE68A');trackSide(1240,t,{scroll:t*120});
  photoHost(t,{x:820,y:740,sc:.82,poses:[[0,'point'],[A.bullet0-.3,'explain']],exprs:[[0,'excited'],[A.none-.2,'surprised']]});
  inAt(t,A.millions-.1,p=>scaled(300,600,p,()=>label(0,0,'MILLIONS OF STONES',{size:46,col:C.navy,fg:'#fff'})));
  inAt(t,A.none-.15,p=>scaled(300,720,p,()=>label(0,0,'BULLET TRAIN: ZERO',{size:46,col:C.red,fg:'#fff'})));
  headline(t,'WHY STONES?',.05,{y:280,size:118,col:C.navy});}
function sLoad(t,a,b){bgDark();trackSide(1250,t,{scroll:0});const d=eIO(clamp(prog(t,a,.7)));train(540,lerp(900,1210,d),620,t);
  const p=clamp(prog(t,A.hard-.2,.4));if(p>0)for(let i=0;i<4;i++){const x=270+i*180;arrowD(x,1230,x,1230+100*p,C.red,12);}
  inAt(t,A.hard-.1,p=>scaled(540,640,p,()=>bigText(0,0,'HUGE LOAD',110,C.red,{stroke:'#fff'})));
  inAt(t,A.rails1-.1,p=>scaled(540,1420,p,()=>label(0,0,'ON TWO THIN RAILS',{size:46,col:'#fff',fg:C.navy})));
  headline(t,'THE PROBLEM',a+.05,{y:300,col:C.red,fg:'#fff',size:110});}
function sSpread(t,a,b){bgStudio('#FEF3C7','#FCD34D');crossSection(540,820,1,t);
  const p=clamp(prog(t,A.spread-.2,.9));if(p>0){for(let i=-3;i<=3;i++){arrowD(540+i*40,900,540+i*40+i*95*p,900+220*p,C.red,9);}}
  inAt(t,A.sleepers-.1,p=>scaled(540,580,p,()=>label(0,0,'RAIL → SLEEPER → STONES',{size:46,col:C.navy,fg:'#fff'})));
  inAt(t,A.ground-.2,p=>scaled(540,1250,p,()=>bigText(0,0,'LOAD SPREADS OUT',76,'#fff',{stroke:C.navy})));
  headline(t,'SPREAD IT',a+.05,{y:300,col:C.navy,fg:C.gold,size:116});}
function sSharp(t,a,b){bgStudio('#F1F5F9','#CBD5E1');ctx.fillStyle='rgba(15,23,42,.08)';ctx.fillRect(40,620,480,700);ctx.fillRect(560,620,480,700);
  for(let r=0;r<5;r++)for(let c=0;c<4;c++)stone(110+c*110+(r%2)*40,720+r*115,120,r*7+c*3+2);
  const roll=t>A.slide?clamp(prog(t,A.slide-.4,1)):0;for(let r=0;r<5;r++)for(let c=0;c<4;c++){const k=r*4+c;stone(630+c*110+(r%2)*40+roll*(rand(k)*200-60),720+r*115+roll*rand(k+3)*60,105,k,{round:1,col:K.stoneL});}
  inAt(t,A.sharp3-.1,p=>{scaled(280,560,p,()=>label(0,0,'SHARP',{size:56,col:K.ok,fg:'#fff'}));});
  inAt(t,A.round-.1,p=>scaled(800,560,p,()=>label(0,0,'ROUND',{size:56,col:K.bad,fg:'#fff'})));
  inAt(t,A.lock-.1,p=>{tick(280,1390,70,p);scaled(280,1240,p,()=>label(0,0,'LOCK TOGETHER',{size:38,col:C.navy,fg:'#fff'}));});
  inAt(t,A.slide-.1,p=>{cross(800,1390,70,p);scaled(800,1240,p,()=>label(0,0,'ROLL LIKE MARBLES',{size:38,col:K.bad,fg:'#fff'}));});
  headline(t,'SHAPE MATTERS',a+.05,{y:300,col:C.navy,fg:'#fff',size:104});}
function sRain(t,a,b){bgDark();ctx.fillStyle='rgba(96,165,250,.06)';ctx.fillRect(0,0,W,H);
  ctx.fillStyle=K.soil;ctx.fillRect(0,1060,540,360);ballastBed(-20,520,940,1100,46,11);
  ctx.fillStyle=K.mud;ctx.fillRect(560,1060,520,360);ctx.fillStyle='rgba(96,165,250,.5)';ctx.beginPath();ctx.ellipse(820,1060,220,30+8*Math.sin(t*3),0,0,7);ctx.fill();
  ctx.strokeStyle=K.rain;ctx.lineWidth=4;for(let i=0;i<40;i++){const x=(i*29)%W,ph=(t*1.6+rand(i))%1,y=480+ph*560;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-8,y+40);ctx.stroke();}
  const dr=clamp(prog(t,A.drains-.2,1.2));for(let i=0;i<8;i++){const ph=(t*.9+i/8)%1;ctx.fillStyle=`rgba(96,165,250,${.9*dr})`;ctx.beginPath();ctx.arc(60+i*60,1100+ph*300,10,0,7);ctx.fill();}
  inAt(t,A.drains-.1,p=>{scaled(270,700,p,()=>label(0,0,'DRAINS THROUGH',{size:44,col:K.rain,fg:C.navy}));tick(270,830,60,p);});
  inAt(t,A.mud-.2,p=>{scaled(820,700,p,()=>label(0,0,'NO STONES = MUD',{size:44,col:K.bad,fg:'#fff'}));cross(820,830,60,p);});
  headline(t,'MONSOON TEST',a+.05,{y:300,col:K.rain,fg:C.navy,size:110});}
function sVibe(t,a,b){bgStudio('#ECFCCB','#A3E635');trackSide(1180,t,{scroll:t*200});
  const v=clamp(prog(t,A.vibration-.2,.6));ctx.strokeStyle=`rgba(239,68,68,${.8*v})`;ctx.lineWidth=6;for(let r=0;r<3;r++){const rr2=((t*1.5+r/3)%1);ctx.globalAlpha=v*(1-rr2);ctx.beginPath();ctx.arc(540,1180,60+rr2*260,Math.PI,0);ctx.stroke();}ctx.globalAlpha=1;
  const m=clamp(prog(t,A.machines-.3,.8));if(m>0){const mx=lerp(-300,540,eIO(m));ctx.fillStyle='#F59E0B';rr(mx-200,880,400,180,20);ctx.fill();ctx.fillStyle='#111827';ctx.font='34px Anton';ctx.textAlign='center';ctx.fillText('TAMPING MACHINE',mx,980);
    ctx.fillStyle='#374151';for(let i=0;i<4;i++){const jig=Math.sin(t*30+i)*8;ctx.fillRect(mx-150+i*100,1060,16,90+jig);}}
  inAt(t,A.vibration-.1,p=>scaled(540,580,p,()=>label(0,0,'SOAKS UP VIBRATION',{size:48,col:C.navy,fg:'#fff'})));
  inAt(t,A.level-.3,p=>scaled(540,1420,p,()=>label(0,0,'REPACKED TO FIX THE LEVEL',{size:40,col:'#fff',fg:C.navy})));
  headline(t,'SHOCK ABSORBER',a+.05,{y:300,col:'#3F6212',fg:'#fff',size:100});}
function sTwist(t,a,b){studio(t,{zoom:1.05,dim:.15});photoHost(t,{x:810,y:780,sc:1.0,enter:a,poses:[[a,'point'],[A.no6-.3,'explain']],exprs:[[a,'suspicious'],[A.bullet6,'excited'],[A.no6,'surprised']]});
  inAt(t,A.bullet6-.1,p=>scaled(290,820,p,()=>label(0,0,'MUMBAI–AHMEDABAD',{size:44,col:'#fff',fg:C.navy})));
  inAt(t,A.bullet6+.2,p=>scaled(290,920,p,()=>label(0,0,'BULLET TRAIN',{size:50,col:C.blue,fg:'#fff'})));
  inAt(t,A.no6-.1,p=>scaled(290,1060,p,()=>bigText(0,0,'NO STONES',84,C.red,{stroke:'#fff'})));
  headline(t,'THE TWIST',a+.05,{y:280,col:C.red,fg:'#fff',size:110});}
function sSlab(t,a,b){bgStudio('#E0E7FF','#A5B4FC');const L=[[0,'RC TRACK BED',K.cam,1220,110],[A.slabs7-.6,'CEMENT ASPHALT MORTAR','#A8A29E',1170,50],[A.slabs7-.2,'PRECAST CONCRETE SLAB',K.slab,1060,110]];
  L.forEach(([ta,txt,col,y,h],i)=>{const p=eIO(clamp(prog(t,Math.max(a,ta),.5)));if(p<=0)return;const yy=lerp(y-200,y,p);ctx.globalAlpha=p;ctx.fillStyle=col;rr(120,yy,840,h,10);ctx.fill();ctx.strokeStyle='rgba(15,23,42,.3)';ctx.lineWidth=3;ctx.stroke();
    ctx.fillStyle=C.navy;ctx.font='30px Anton';ctx.textAlign='center';ctx.fillText(txt,540,yy+h/2+11);ctx.globalAlpha=1;});
  const rp=eIO(clamp(prog(t,A.slabs7+.2,.5)));if(rp>0){ctx.globalAlpha=rp;[340,740].forEach(x=>{ctx.fillStyle=K.rail;ctx.fillRect(x-40,1040,80,14);ctx.fillRect(x-10,950,20,92);rr(x-28,920,56,36,6);ctx.fill();});ctx.globalAlpha=1;}
  inAt(t,A.shinkansen-.1,p=>scaled(540,640,p,()=>label(0,0,'JAPAN SHINKANSEN DESIGN',{size:44,col:C.navy,fg:'#fff'})));
  inAt(t,A.jslab-.1,p=>scaled(540,780,p,()=>bigText(0,0,'J-SLAB',120,C.gold,{stroke:C.navy})));
  note(540,1390,'First use of J-slab in India (NHSRCL); line built for 320 km/h',{size:26,col:'rgba(15,27,45,.8)'});
  headline(t,'BALLASTLESS',a+.05,{y:300,col:C.navy,fg:'#fff',size:112});}
function sCompare(t,a,b){bgDark();ctx.fillStyle='rgba(255,255,255,.05)';ctx.fillRect(0,450,540,980);
  ctx.save();ctx.beginPath();ctx.rect(40,900,460,240);ctx.clip();ballastBed(30,510,900,1150,44,21);ctx.restore();
  ctx.fillStyle=K.slab;rr(580,980,460,120,10);ctx.fill();ctx.fillStyle=K.cam;rr(580,1100,460,60,8);ctx.fill();
  const rep=(Math.sin(t*6)>0)?1:0;ctx.fillStyle='#F59E0B';rr(160,760+rep*20,220,110,16);ctx.fill();ctx.fillStyle='#374151';for(let i=0;i<3;i++)ctx.fillRect(190+i*70,870+rep*20,14,50);
  ctx.fillStyle='#fff';ctx.font='700 34px Mont';ctx.textAlign='center';ctx.fillText('STONES',270,540);ctx.fillText('SLAB',810,540);
  inAt(t,A.stones8,p=>scaled(270,1260,p,()=>label(0,0,'REPACK AGAIN & AGAIN',{size:34,col:C.orange,fg:'#fff'})));
  inAt(t,A.cost-.1,p=>scaled(810,820,p,()=>label(0,0,'COSTS MORE',{size:44,col:C.red,fg:'#fff'})));
  inAt(t,A.put-.2,p=>scaled(810,1260,p,()=>label(0,0,'STAYS PUT',{size:48,col:K.ok,fg:'#fff'})));
  headline(t,'THE TRADE-OFF',a+.05,{y:300,col:C.gold,fg:C.navy,size:104});}
function sPayoff(t,a,b){studio(t,{zoom:lerp(1.03,1.1,eIO(prog(t,a,b-a)))});photoHost(t,{x:800,y:760,sc:1.05,enter:a,poses:[[a,'explain'],[A.track9-.4,'point']],exprs:[[a,'happy'],[A.track9,'smirk']]});
  for(let i=0;i<9;i++){const p=pop(t,a+.15+i*.07,.4);if(p>0)stone(110+(i%3)*110,960+Math.floor(i/3)*100,100*p,i*5+1);}
  inAt(t,A.rubbish-.1,p=>scaled(270,800,p,()=>label(0,0,'NOT RUBBISH',{size:46,col:'#fff',fg:C.navy})));
  inAt(t,A.track9-.2,p=>scaled(270,1300,p,()=>label(0,0,'YOUR TRAIN STAYS ON TRACK',{size:30,col:C.gold,fg:C.navy})));
  headline(t,'TINY STONES. BIG JOB.',a+.05,{y:280,col:C.gold,fg:C.navy,size:92});dust(t,'rgba(255,255,255,.6)',30);}
