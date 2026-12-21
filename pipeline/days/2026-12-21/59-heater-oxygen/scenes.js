// ---------- reel 59: does the room heater eat oxygen? (no combustion = no O2 used; resistive heating; dry air; twist: angithi/gas heater in closed room = CO, binds haemoglobin ~200-250x) ----------
const aw=(w,li,last=0)=>{let r=null;for(const x of WORDS)if(x[3]===li&&norm(x[0])===norm(w)){r=x[1];if(!last)return r;}if(r!==null)return r;console.error('anchor missing',w,li);return LS(li);};
const G='#16A34A',O2='#38BDF8',CO='#64748B';
function heater(x,y,s,t,{glow=1,cut=0}={}){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle='#E5E7EB';rr(-170,-120,340,240,30);ctx.fill();ctx.strokeStyle='#9CA3AF';ctx.lineWidth=6;ctx.stroke();
  ctx.fillStyle='#111827';rr(-140,-90,280,160,16);ctx.fill();for(let i=0;i<2;i++){const g=glow*(0.85+.15*Math.sin(t*9+i));ctx.shadowColor='#FB923C';ctx.shadowBlur=40*g;ctx.fillStyle=`rgb(${Math.round(lerp(90,255,g))},${Math.round(lerp(90,120,g))},40)`;rr(-120,-60+i*70,240,26,13);ctx.fill();}
  ctx.shadowBlur=0;ctx.fillStyle='#9CA3AF';ctx.fillRect(-120,120,30,50);ctx.fillRect(90,120,30,50);ctx.restore();}
function jar(x,y,s,t,o){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle='#fff';rr(-30,40,60,180,8);ctx.fill();
  const f=o;if(f>0.02){ctx.fillStyle='#FDBA74';ctx.beginPath();ctx.ellipse(0,10-20*f+Math.sin(t*20)*3,18*f+4,50*f+6,0,0,7);ctx.fill();ctx.fillStyle='#FDE047';ctx.beginPath();ctx.ellipse(0,20-10*f,9*f+2,26*f+3,0,0,7);ctx.fill();}
  ctx.strokeStyle='rgba(255,255,255,.9)';ctx.lineWidth=10;rr(-150,-160,300,400,40);ctx.stroke();ctx.fillStyle='rgba(186,230,253,.18)';rr(-150,-160,300,400,40);ctx.fill();ctx.fillStyle='#94A3B8';rr(-165,-190,330,40,12);ctx.fill();ctx.restore();}
function angithi(x,y,s,t){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle='#9A3412';ctx.beginPath();ctx.moveTo(-150,-40);ctx.lineTo(150,-40);ctx.lineTo(100,120);ctx.lineTo(-100,120);ctx.closePath();ctx.fill();
  for(let i=0;i<9;i++){const g=.6+.4*Math.sin(t*5+i*2);ctx.fillStyle=`rgb(255,${Math.round(80+80*g)},40)`;ctx.beginPath();ctx.arc(-110+i*28,-50-rand(i)*20,22,0,7);ctx.fill();}ctx.restore();}
function molecules(x,y,w,h,t,n,col,lab,a=1){ctx.save();ctx.globalAlpha=a;for(let i=0;i<n;i++){const px=x+((rand(i)*w+t*40*(rand(i+9)-.5))%w+w)%w,py=y+((rand(i+3)*h+t*30*(rand(i+5)-.5))%h+h)%h;
  ctx.fillStyle=col;ctx.beginPath();ctx.arc(px,py,20,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.font='20px Anton';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(lab,px,py+1);}ctx.restore();}
function room(x,y,w,h,{door=1}={}){ctx.save();ctx.strokeStyle='#E2E8F0';ctx.lineWidth=14;ctx.strokeRect(x,y,w,h);ctx.fillStyle=door?'#7C2D12':'transparent';ctx.fillRect(x+w-150,y+h-280,110,270);ctx.restore();}
function bed(x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle='#475569';rr(-200,-20,400,90,16);ctx.fill();ctx.fillStyle='#CBD5E1';rr(-190,-60,380,60,20);ctx.fill();ctx.fillStyle='#fff';rr(-185,-95,110,50,18);ctx.fill();ctx.fillStyle='#60A5FA';rr(-80,-80,260,50,18);ctx.fill();ctx.restore();}
function buildScenes(){A={};
  A.home0=aw('home',0);A.oxygen0=aw("oxygen.",0);A.is0=aw('Is',0);
  A.burn1=aw('burn,',1);A.candle1=aw('candle',1);A.jar1=aw('jar.',1);
  A.nothing2=aw('nothing.',2);A.current2=aw('Current',2);A.hot2=aw('hot.',2);
  A.blower3=aw('Blower,',3);A.halogen3=aw('halogen,',3);A.oil3=aw('oil-filled',3);A.untouched3=aw('untouched.',3);
  A.stuffy4=aw('stuffy?',4);
  A.humid5=aw('humidity,',5);A.dry5=aw('dry',5);
  A.twist=aw('twist.',6);A.flame6=aw('flame.',6);
  A.coal7=aw('coal',7);A.closed7=aw('closed',7);A.eats7=aw('eats',7);A.mono7=aw('monoxide.',7);
  A.see8=aw('see',8);A.grabs8=aw('grabs',8);A.two8=aw('two',8);
  A.sleep9=aw('sleeping',9);
  A.fine10=aw('Fine,',10);A.bed10=aw('bed.',10);A.never10=aw('Never',10);A.room10=aw('room.',10);
  buildFromLines([sHook,sCandle,sWire,sTypes,sStuffy,sDry,sTwist,sAngithi,sBlood,sSleep,sPayoff],[1,0,0,0,0,0,1,0,0,0,1]);}
function sHook(t,a,b){bgStudio('#FFEDD5','#FED7AA');heater(280,950,.95,t);
  photoHost(t,{x:820,y:820,sc:.8,poses:[[0,'explain'],[A.is0-.2,'shrug']],exprs:[[0,'smirk'],[A.is0-.2,'suspicious']]});
  inAt(t,A.home0,p=>scaled(300,640,p,()=>bubble(0,0,440,150,'"SWITCH IT OFF!\nIT EATS OXYGEN!"',{size:40})));
  inAt(t,A.is0-.1,p=>scaled(280,1250,p,()=>bigText(0,0,'TRUE?',110,C.red,{stroke:'#fff'})));
  headline(t,'HEATER MYTH',.05,{y:280,size:116,col:C.orange,fg:'#fff'});}
function sCandle(t,a,b){bgDark();const o=1-clamp(prog(t,A.candle1+.3,1.6))*.9;jar(540,880,1.3,t,o);
  inAt(t,A.burn1-.1,p=>scaled(540,570,p,()=>label(0,0,'FIRE NEEDS O₂',{size:64,col:C.orange,fg:'#fff'})));
  inAt(t,A.jar1-.1,p=>scaled(540,1330,p,()=>label(0,0,'NO O₂ LEFT = FLAME DIES',{size:44,col:'#fff',fg:C.navy})));
  headline(t,'WHAT USES OXYGEN?',a+.05,{y:300,col:'#fff',fg:C.navy,size:96});}
function sWire(t,a,b){bgDark();const g=clamp(prog(t,A.current2,1.2));ctx.save();ctx.translate(540,900);ctx.strokeStyle=`rgb(${Math.round(lerp(120,255,g))},${Math.round(lerp(120,110,g))},${Math.round(lerp(120,40,g))})`;ctx.shadowColor='#FB923C';ctx.shadowBlur=50*g;ctx.lineWidth=22;ctx.lineCap='round';ctx.beginPath();
  for(let i=0;i<=60;i++){const x=-380+i*12.7,y=Math.sin(i*.9)*90;i?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.stroke();ctx.shadowBlur=0;
  if(t>A.current2){for(let k=0;k<14;k++){const ph=(t*.6+k/14)%1,i=ph*60;ctx.fillStyle=C.gold;ctx.beginPath();ctx.arc(-380+i*12.7,Math.sin(i*.9)*90,12,0,7);ctx.fill();}}ctx.restore();
  inAt(t,a+.1,p=>{scaled(540,600,p,()=>label(0,0,'NO FIRE. NO FUEL.',{size:56,col:C.red,fg:'#fff'}));});
  inAt(t,A.current2,p=>scaled(240,1130,p,()=>label(0,0,'⚡ CURRENT',{size:44,col:C.gold,fg:C.navy})));
  inAt(t,A.hot2-.1,p=>scaled(800,1130,p,()=>label(0,0,'WIRE HEATS UP',{size:44,col:C.orange,fg:'#fff'})));
  headline(t,'INSIDE A HEATER',a+.05,{y:300,col:C.orange,fg:'#fff',size:104});}
function sTypes(t,a,b){bgStudio('#E0F2FE','#BAE6FD');
  inAt(t,A.blower3-.1,p=>scaled(200,800,p,()=>{ctx.fillStyle='#fff';rr(-110,-130,220,260,30);ctx.fill();ctx.save();ctx.rotate(t*12);ctx.fillStyle='#94A3B8';for(let i=0;i<4;i++){ctx.rotate(Math.PI/2);ctx.beginPath();ctx.ellipse(0,-45,22,45,0,0,7);ctx.fill();}ctx.restore();label(0,190,'BLOWER',{size:36,col:C.navy,fg:'#fff'});}));
  inAt(t,A.halogen3-.1,p=>scaled(540,800,p,()=>{ctx.fillStyle='#fff';rr(-100,-150,200,300,30);ctx.fill();for(let i=0;i<3;i++){ctx.shadowColor='#FB923C';ctx.shadowBlur=30;ctx.fillStyle='#FDBA74';rr(-20+0,-120+i*90,40,70,20);ctx.fill();}ctx.shadowBlur=0;label(0,210,'HALOGEN',{size:36,col:C.navy,fg:'#fff'});}));
  inAt(t,A.oil3-.1,p=>scaled(880,800,p,()=>{for(let i=0;i<6;i++){ctx.fillStyle='#F8FAFC';rr(-120+i*42,-130,36,260,16);ctx.fill();ctx.strokeStyle='#CBD5E1';ctx.lineWidth=3;ctx.stroke();}label(0,190,'OIL-FILLED',{size:36,col:C.navy,fg:'#fff'});}));
  inAt(t,A.untouched3-.2,p=>{scaled(540,1250,p,()=>label(0,0,'O₂ UNTOUCHED',{size:66,col:G,fg:'#fff'}));tick(820,1250,44,p);});
  headline(t,'ALL ELECTRIC',a+.05,{y:300,col:C.blue,fg:'#fff',size:120});}
function sStuffy(t,a,b){bgStudio('#FEF3C7','#FDE68A');room(190,560,700,760);heater(380,1170,.6,t);figure(640,1080,1.3,C.blue,.05);
  inAt(t,A.stuffy4-.3,p=>scaled(720,700,p,()=>bigText(0,0,'?',200,C.red,{stroke:'#fff'})));
  headline(t,'THEN WHY SO STUFFY?',a+.05,{y:300,col:C.orange,fg:'#fff',size:92});}
function sDry(t,a,b){bgDark();const h=clamp(prog(t,A.humid5-.1,1.4));const v=Math.round(lerp(55,25,h));
  ctx.save();ctx.translate(540,860);ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(0,0,220,0,7);ctx.fill();ctx.strokeStyle=O2;ctx.lineWidth=30;ctx.beginPath();ctx.arc(0,0,180,Math.PI*.75,Math.PI*.75+Math.PI*1.5*(v/100));ctx.stroke();ctx.restore();
  bigText(540,880,v+'%',120,C.navy,{stroke:'#fff'});label(540,1000,'HUMIDITY',{size:36,col:O2,fg:C.navy});
  for(let i=0;i<6;i++){const ph=(t*.7+i/6)%1;ctx.globalAlpha=(1-ph)*(1-h*.7);ctx.fillStyle=O2;ctx.beginPath();ctx.arc(200+i*140,1300-ph*200,14,0,7);ctx.fill();}ctx.globalAlpha=1;
  inAt(t,A.dry5-.2,p=>scaled(540,1250,p,()=>label(0,0,'DRY NOSE + THROAT',{size:52,col:C.orange,fg:'#fff'})));
  headline(t,'IT\'S DRY AIR',a+.05,{y:300,col:O2,fg:C.navy,size:120});}
function sTwist(t,a,b){studio(t,{zoom:1.05,dim:.15});photoHost(t,{x:800,y:780,sc:1.0,enter:a,poses:[[a,'point'],[A.flame6-.3,'explain']],exprs:[[a,'suspicious'],[A.flame6-.2,'serious']]});
  inAt(t,A.flame6-.3,p=>scaled(280,880,p,()=>{ctx.fillStyle='#FB923C';ctx.beginPath();ctx.moveTo(0,-170);ctx.quadraticCurveTo(110,-20,80,60);ctx.quadraticCurveTo(40,130,0,130);ctx.quadraticCurveTo(-40,130,-80,60);ctx.quadraticCurveTo(-110,-20,0,-170);ctx.fill();ctx.fillStyle='#FDE047';ctx.beginPath();ctx.ellipse(0,60,40,70,0,0,7);ctx.fill();}));
  inAt(t,A.flame6,p=>scaled(280,1130,p,()=>label(0,0,'FEAR THE FLAME',{size:48,col:C.red,fg:'#fff'})));
  headline(t,'THE TWIST',a+.05,{y:280,col:C.red,fg:'#fff',size:110});}
function sAngithi(t,a,b){bgDark();room(140,520,800,860);angithi(400,1200,1,t);const c=clamp(prog(t,A.closed7,b-A.closed7));
  molecules(170,560,740,560,t,Math.round(10*(1-c*.7)),O2,'O₂',1);molecules(170,560,740,560,t+7,Math.round(14*c),CO,'CO',c);
  inAt(t,A.closed7-.1,p=>scaled(830,1250,p,()=>label(0,0,'DOOR SHUT',{size:40,col:'#7C2D12',fg:'#fff'})));
  inAt(t,A.mono7-.3,p=>scaled(540,1430,p,()=>label(0,0,'CARBON MONOXIDE',{size:52,col:CO,fg:'#fff'})));
  headline(t,'ANGITHI + CLOSED ROOM',a+.05,{y:300,col:C.red,fg:'#fff',size:88});}
function sBlood(t,a,b){bgStudio('#FEE2E2','#FECACA');
  for(let i=0;i<5;i++){const x=180+i*180,y=880+Math.sin(t*2+i)*30;ctx.fillStyle='#DC2626';ctx.beginPath();ctx.ellipse(x,y,80,60,0,0,7);ctx.fill();ctx.fillStyle='#B91C1C';ctx.beginPath();ctx.ellipse(x,y,40,26,0,0,7);ctx.fill();
    const grab=clamp(prog(t,A.grabs8-.1+i*.12,.4));if(grab>0){ctx.fillStyle=CO;ctx.beginPath();ctx.arc(x,lerp(600,820,grab),30,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.font='26px Anton';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('CO',x,lerp(600,820,grab));}
    else{ctx.fillStyle=O2;ctx.beginPath();ctx.arc(x,820,26,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.font='22px Anton';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('O₂',x,820);}}
  inAt(t,A.see8-.1,p=>scaled(540,560,p,()=>label(0,0,'NO COLOUR. NO SMELL.',{size:52,col:C.navy,fg:'#fff'})));
  inAt(t,A.two8-.2,p=>scaled(540,1200,p,()=>bigText(0,0,'200×+ STRONGER GRIP',96,C.red,{stroke:'#fff'})));
  note(540,480,'Haemoglobin binds CO ~200-250x more than O₂ (NIH StatPearls; UKHSA)',{size:26,col:'rgba(60,20,20,.7)'});
  headline(t,'INSIDE YOUR BLOOD',a+.05,{y:300,col:C.red,fg:'#fff',size:104});}
function sSleep(t,a,b){bgDark();room(140,560,800,820,{door:1});bed(470,1180,1.1);ctx.fillStyle='#94A3B8';ctx.font='70px Anton';ctx.textAlign='center';for(let k=0;k<3;k++){const ph=(t*.5+k/3)%1;ctx.globalAlpha=1-ph;ctx.fillText('z',420+ph*80,1040-ph*200);}ctx.globalAlpha=1;
  molecules(170,600,740,380,t,10,CO,'CO',.7);
  inAt(t,A.sleep9,p=>scaled(540,1430,p,()=>label(0,0,'NO WARNING SIGN',{size:52,col:C.red,fg:'#fff'})));
  headline(t,'THE SILENT DANGER',a+.05,{y:300,col:'#fff',fg:C.navy,size:100});}
function sPayoff(t,a,b){bgStudio('#E2E8F0','#CBD5E1');photoHost(t,{x:820,y:800,sc:1.0,enter:a,poses:[[a,'explain'],[A.never10-.3,'point']],exprs:[[a,'happy'],[A.never10-.3,'serious']]});
  inAt(t,A.fine10-.2,p=>scaled(290,640,p,()=>{heater(0,0,.55,t);tick(150,-90,40,p);}));
  inAt(t,A.bed10-.3,p=>scaled(290,830,p,()=>label(0,0,'AWAY FROM BED',{size:40,col:G,fg:'#fff'})));
  inAt(t,A.never10-.2,p=>scaled(290,1060,p,()=>{angithi(0,0,.6,t);cross(0,0,80,p);}));
  inAt(t,A.room10-.3,p=>scaled(290,1250,p,()=>label(0,0,'NEVER IN A CLOSED ROOM',{size:34,col:C.red,fg:'#fff'})));
  headline(t,'STAY WARM, STAY SAFE',a+.05,{y:280,col:C.navy,fg:'#fff',size:96});}
