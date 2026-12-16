// ---------- reel 43: the pressure cooker whistle is not a timer ----------
const K={steel:'#CBD5E1',steelD:'#64748B',steelL:'#F1F5F9',blk:'#1F2937',ring:'#DC2626',steam:'rgba(255,255,255,',flame:'#3B82F6',flameY:'#FBBF24',dal:'#EAB308',hot:'#F97316',ok:'#22C55E'};
const aw=(w,li,last=0)=>{let r=null;for(const x of WORDS)if(x[3]===li&&norm(x[0])===norm(w)){r=x[1];if(!last)return r;}if(r!==null)return r;console.error('anchor missing',w,li);return LS(li);};
function puff(x,y,t,{n=6,spread=40,rise=260,a=.8,size=40,speed=.9}={}){for(let i=0;i<n;i++){const ph=(t*speed+i/n)%1;ctx.fillStyle=K.steam+(a*(1-ph)).toFixed(3)+')';ctx.beginPath();ctx.arc(x+Math.sin(i*2.3+t*2)*spread*ph,y-ph*rise,size*(.5+ph),0,7);ctx.fill();}}
function flame(x,y,s,t,lvl=1){ctx.save();ctx.translate(x,y);for(let i=-3;i<=3;i++){const h=s*(.55+.25*Math.sin(t*14+i*1.7))*lvl;ctx.fillStyle=K.flame;ctx.beginPath();ctx.moveTo(i*s*.14-s*.06,0);ctx.quadraticCurveTo(i*s*.14,-h*1.2,i*s*.14+s*.06,0);ctx.fill();ctx.fillStyle=K.flameY;ctx.beginPath();ctx.moveTo(i*s*.14-s*.025,0);ctx.quadraticCurveTo(i*s*.14,-h*.5,i*s*.14+s*.025,0);ctx.fill();}
  ctx.fillStyle='#334155';rr(-s*.6,0,s*1.2,s*.1,s*.03);ctx.fill();ctx.restore();}
// cooker: x,y = bottom centre; s = body width
function cooker(x,y,s,t,{lift=0,steam=0,cut=0,ring=0,blocked=0,plug=0,plugMelt=0}={}){ctx.save();ctx.translate(x,y);const h=s*.62;
  ctx.fillStyle=K.steel;ctx.shadowColor='rgba(0,0,0,.3)';ctx.shadowBlur=30;rr(-s/2,-h,s,h,s*.06);ctx.fill();ctx.shadowBlur=0;
  ctx.fillStyle=K.steelL;ctx.globalAlpha=.6;ctx.fillRect(-s*.42,-h*.9,s*.06,h*.75);ctx.globalAlpha=1;
  if(cut){ctx.fillStyle='#0F172A';rr(-s*.44,-h*.92,s*.88,h*.86,s*.03);ctx.fill();ctx.fillStyle='rgba(59,130,246,.55)';ctx.fillRect(-s*.44,-h*.42,s*.88,h*.36);
    for(let i=0;i<8;i++){const ph=(t*.7+i/8)%1;ctx.fillStyle='rgba(255,255,255,.5)';ctx.beginPath();ctx.arc(-s*.35+i*s*.1,-h*.1-ph*h*.3,6,0,7);ctx.fill();}
    for(let i=0;i<14;i++){const px=-s*.38+((i*53+t*60)%(s*.76)),py=-h*.85+((i*37+t*45)%(h*.38));ctx.fillStyle='rgba(255,255,255,.7)';ctx.beginPath();ctx.arc(px,py,5,0,7);ctx.fill();}}
  // handle
  ctx.fillStyle=K.blk;rr(s*.48,-h*.98,s*.62,s*.07,s*.03);ctx.fill();
  // lid
  ctx.fillStyle=K.steelD;rr(-s*.53,-h-s*.05,s*1.06,s*.07,s*.03);ctx.fill();
  if(ring){ctx.strokeStyle=K.ring;ctx.lineWidth=s*.025;ctx.shadowColor=K.ring;ctx.shadowBlur=30*ring;ctx.beginPath();ctx.moveTo(-s*.52,-h-s*.01);ctx.lineTo(s*.52,-h-s*.01);ctx.stroke();ctx.shadowBlur=0;}
  ctx.fillStyle=K.steel;ctx.beginPath();ctx.ellipse(0,-h-s*.05,s*.42,s*.08,0,Math.PI,0);ctx.fill();
  // vent pipe + weight
  const vy=-h-s*.13;ctx.fillStyle=K.steelD;ctx.fillRect(-s*.025,vy-s*.07,s*.05,s*.08);
  if(blocked){ctx.fillStyle=K.dal;ctx.beginPath();ctx.arc(0,vy-s*.03,s*.03,0,7);ctx.fill();}
  const ly=-lift*s*.06;ctx.fillStyle=K.blk;ctx.beginPath();ctx.moveTo(-s*.07,vy-s*.06+ly);ctx.lineTo(s*.07,vy-s*.06+ly);ctx.lineTo(s*.05,vy-s*.2+ly);ctx.lineTo(-s*.05,vy-s*.2+ly);ctx.closePath();ctx.fill();
  ctx.beginPath();ctx.arc(0,vy-s*.22+ly,s*.04,0,7);ctx.fill();
  if(steam>0)puff(0,vy-s*.08,t,{n:8,spread:s*.25,rise:s*.6,a:.85*steam,size:s*.05,speed:1.6});
  // safety plug
  if(plug){ctx.fillStyle=plugMelt>0?K.hot:'#9CA3AF';ctx.beginPath();ctx.ellipse(-s*.25,-h-s*.08,s*.04,s*.025*(1-plugMelt*.6),0,0,7);ctx.fill();
    if(plugMelt>.5)puff(-s*.25,-h-s*.1,t,{n:8,spread:s*.2,rise:s*.5,a:.9,size:s*.05,speed:1.8});}
  ctx.restore();}
function thermo(x,y,h,v,{col=C.red}={}){ctx.save();ctx.translate(x,y);ctx.fillStyle='#fff';rr(-22,-h,44,h,22);ctx.fill();ctx.beginPath();ctx.arc(0,10,38,0,7);ctx.fill();
  const f=clamp((v-80)/50);ctx.fillStyle=col;ctx.beginPath();ctx.arc(0,10,28,0,7);ctx.fill();ctx.fillRect(-11,-h*f*.92,22,h*f*.92+10);
  ctx.fillStyle=C.navy;ctx.font='44px Anton';ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillText(Math.round(v)+'°C',50,-h*f*.92);ctx.restore();}
function gauge(x,y,r,v,lbl){ctx.save();ctx.translate(x,y);ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fill();ctx.strokeStyle=C.navy;ctx.lineWidth=8;ctx.stroke();
  ctx.strokeStyle=C.red;ctx.lineWidth=14;ctx.beginPath();ctx.arc(0,0,r*.78,Math.PI*1.65,Math.PI*1.95);ctx.stroke();
  const ang=Math.PI*.75+Math.PI*1.5*clamp(v);ctx.strokeStyle=C.navy;ctx.lineWidth=8;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(ang)*r*.75,Math.sin(ang)*r*.75);ctx.stroke();
  ctx.fillStyle=C.navy;ctx.font=`${r*.3}px Anton`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(lbl,0,r*.45);ctx.restore();}
function arrow(x0,y0,x1,y1,col,w=16){ctx.save();ctx.strokeStyle=col;ctx.fillStyle=col;ctx.lineWidth=w;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();
  const a=Math.atan2(y1-y0,x1-x0);ctx.beginPath();ctx.moveTo(x1+Math.cos(a)*w*1.6,y1+Math.sin(a)*w*1.6);ctx.lineTo(x1+Math.cos(a+2.4)*w*2.2,y1+Math.sin(a+2.4)*w*2.2);ctx.lineTo(x1+Math.cos(a-2.4)*w*2.2,y1+Math.sin(a-2.4)*w*2.2);ctx.fill();ctx.restore();}
function buildScenes(){A={};
  A.whistle0=aw('whistle',0);A.ready=aw('ready',0);A.pressure0=aw('pressure',0);
  A.hundred=aw('hundred',1);A.steam1=aw('steam',1);
  A.ring=aw('ring',2);A.trapped=aw('trapped',2);A.doubles=aw('doubles',2);
  A.twenty=aw('twenty',3);A.faster3=aw('faster',3);
  A.weight4=aw('weight',4);A.pipe4=aw('pipe',4);
  A.pushes=aw('pushes',5);A.lifts=aw('lifts',5);A.drops=aw('drops',5);
  A.twist=aw('twist',6);A.timer=aw('timer',6);A.bigger=aw('bigger',6);A.dal6=aw('dal',6);
  A.low=aw('low',7);A.same=aw('same',7);A.gas=aw('gas',7);
  A.froth=aw('froth',8);A.melts=aw('melts',8);A.escape=aw('escape',8);
  A.shouting=aw('shouting',9);A.breathing=aw('breathing',9);
  buildFromLines([sHook,sOpen,sSeal,sTemp,sWeight,sLift,sTwist,sFlame,sSafety,sPayoff],[1,0,0,0,0,0,1,0,0,1]);}
function sHook(t,a,b){bgStudio('#FEF3C7','#FDBA74');flame(330,1360,300,t,1);const wl=(Math.sin(t*9)>.2)?1:0;cooker(330,1340,380,t,{lift:wl,steam:1});
  photoHost(t,{x:820,y:770,sc:.85,poses:[[0,'point'],[A.pressure0-.3,'explain']],exprs:[[0,'suspicious'],[A.pressure0,'smirk']]});
  inAt(t,A.ready-.25,p=>{scaled(330,560,p,()=>label(0,0,'"DAL IS READY"',{size:52,col:'#fff',fg:C.navy}));const q=clamp(prog(t,A.ready+.2,.35));if(q>0){ctx.strokeStyle=C.red;ctx.lineWidth=12;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(150,560);ctx.lineTo(150+360*q,560);ctx.stroke();}});
  inAt(t,A.pressure0-.1,p=>scaled(330,660,p,()=>label(0,0,'PRESSURE RELEASE',{size:52,col:C.red,fg:'#fff'})));
  headline(t,'THAT WHISTLE?',.05,{y:280,size:116,col:C.navy});}
function sOpen(t,a,b){bgStudio('#E0F2FE','#BAE6FD');flame(430,1320,320,t,1);
  ctx.fillStyle=K.steelD;rr(250,1060,360,240,30);ctx.fill();ctx.fillStyle='rgba(59,130,246,.8)';ctx.fillRect(270,1100,320,180);
  for(let i=0;i<8;i++){const ph=(t*1.2+i/8)%1;ctx.fillStyle='rgba(255,255,255,.7)';ctx.beginPath();ctx.arc(290+i*40,1270-ph*160,8,0,7);ctx.fill();}
  puff(430,1040,t,{n:10,spread:120,rise:380,a:.7,size:40,speed:.8});
  thermo(820,1250,520,Math.min(100,80+40*clamp(prog(t,a,1.2))));
  inAt(t,A.hundred-.1,p=>scaled(820,560,p,()=>label(0,0,'STUCK AT 100°C',{size:50,col:C.navy,fg:'#fff'})));
  inAt(t,A.steam1-.1,p=>scaled(430,880,p,()=>label(0,0,'EXTRA HEAT = STEAM',{size:44,col:'#fff',fg:C.navy})));
  headline(t,'OPEN POT',a+.05,{y:300,col:C.navy,fg:'#fff',size:120});}
function sSeal(t,a,b){bgDark();const r=pop(t,A.ring-.1,.5);cooker(400,1360,460,t,{cut:1,ring:r>0?1:0});
  gauge(850,820,150,t<A.doubles?0.25:lerp(.25,.75,eIO(clamp(prog(t,A.doubles-.1,.6)))),t<A.doubles?'1x':'2x');
  inAt(t,A.ring-.1,p=>scaled(400,690,p,()=>label(0,0,'RUBBER RING SEALS',{size:44,col:K.ring,fg:'#fff'})));
  inAt(t,A.trapped-.1,p=>scaled(400,1420,p,()=>label(0,0,'STEAM TRAPPED',{size:44,col:'#fff',fg:C.navy})));
  inAt(t,A.doubles-.1,p=>scaled(850,1060,p,()=>bigText(0,0,'PRESSURE x2',72,C.gold,{stroke:C.navy})));
  headline(t,'SEAL IT',a+.05,{y:300,col:C.gold,fg:C.navy,size:120});}
function sTemp(t,a,b){bgStudio('#FFE4E6','#FDA4AF');const v=lerp(100,120,eIO(clamp(prog(t,a+.3,Math.max(.5,A.twenty-a)))));thermo(300,1300,700,v);
  inAt(t,A.twenty-.1,p=>scaled(720,760,p,()=>bigText(0,0,'120°C',170,C.red,{stroke:'#fff'})));
  inAt(t,A.faster3-.4,p=>{scaled(720,1050,p,()=>label(0,0,'DAL COOKS',{size:52,col:C.navy,fg:'#fff'}));scaled(720,1170,p,()=>label(0,0,'SEVERAL TIMES FASTER',{size:46,col:C.red,fg:'#fff'}));});
  note(540,1400,'About 1 kgf/cm² above outside air (Indian standard IS 2347)',{size:26,col:'rgba(15,27,45,.75)'});
  headline(t,'HOTTER THAN BOILING',a+.05,{y:300,col:C.red,fg:'#fff',size:92});}
function sWeight(t,a,b){bgStudio('#F1F5F9','#CBD5E1');const z=lerp(1,1.25,eIO(clamp(prog(t,a,b-a))));ctx.save();ctx.translate(540,1150);ctx.scale(z,z);ctx.translate(-540,-1150);
  ctx.fillStyle=K.steel;rr(140,1180,800,240,30);ctx.fill();ctx.fillStyle=K.steelD;ctx.fillRect(510,1020,60,170);
  ctx.fillStyle=K.blk;ctx.beginPath();ctx.moveTo(420,1040);ctx.lineTo(660,1040);ctx.lineTo(620,800);ctx.lineTo(460,800);ctx.closePath();ctx.fill();ctx.beginPath();ctx.arc(540,770,60,0,7);ctx.fill();ctx.restore();
  inAt(t,A.weight4-.1,p=>scaled(240,760,p,()=>label(0,0,'SMALL WEIGHT',{size:46,col:C.navy,fg:'#fff'})));
  inAt(t,A.pipe4-.1,p=>scaled(840,1000,p,()=>label(0,0,'NARROW PIPE',{size:46,col:C.orange,fg:'#fff'})));
  headline(t,'THE WHISTLE',a+.05,{y:300,col:C.navy,fg:'#fff',size:120});}
function sLift(t,a,b){bgDark();const up=t>A.lifts&&t<A.drops?eIO(clamp(prog(t,A.lifts-.1,.25))):(t>=A.drops?1-eIO(clamp(prog(t,A.drops,.3))):0);
  ctx.fillStyle=K.steel;rr(240,1250,600,170,30);ctx.fill();ctx.fillStyle=K.steelD;ctx.fillRect(510,1060,60,200);
  const wy=-up*120;ctx.fillStyle='#374151';ctx.beginPath();ctx.moveTo(430,1070+wy);ctx.lineTo(650,1070+wy);ctx.lineTo(610,860+wy);ctx.lineTo(470,860+wy);ctx.closePath();ctx.fill();ctx.beginPath();ctx.arc(540,830+wy,55,0,7);ctx.fill();
  if(up>.3){puff(540,1060,t,{n:10,spread:220,rise:260,a:.9,size:30,speed:2.4});}
  const sp=clamp(prog(t,A.pushes-.2,.8));arrow(700,1250,700,1250-200*sp,'#60A5FA',18);arrow(380,820+wy,380,820+wy+170,C.red,18);
  ctx.fillStyle='#fff';ctx.font='34px Anton';ctx.textAlign='center';ctx.fillText('STEAM',760,1300);ctx.fillText('WEIGHT',380,780+wy);
  inAt(t,A.pushes-.1,p=>scaled(540,560,p,()=>label(0,0,'STEAM PUSH > WEIGHT',{size:50,col:'#60A5FA',fg:C.navy})));
  inAt(t,A.lifts-.05,p=>scaled(840,700,p,()=>bigText(0,0,'WHEEE!',80,C.gold,{stroke:C.navy})));
  inAt(t,A.drops-.1,p=>scaled(540,1410,p,()=>label(0,0,'PRESSURE DROPS. REPEAT.',{size:42,col:'#fff',fg:C.navy})));
  headline(t,'LIFT. HISS. DROP.',a+.05,{y:300,col:C.gold,fg:C.navy,size:104});}
function sTwist(t,a,b){studio(t,{zoom:1.05,dim:.15});photoHost(t,{x:810,y:780,sc:1.0,enter:a,poses:[[a,'point'],[A.bigger-.3,'explain']],exprs:[[a,'suspicious'],[A.timer,'serious'],[A.dal6,'smirk']]});
  inAt(t,A.timer-.3,p=>{scaled(290,800,p,()=>label(0,0,'WHISTLE = TIMER',{size:48,col:'#fff',fg:C.navy}));const q=clamp(prog(t,A.timer+.1,.35));if(q>0){ctx.strokeStyle=C.red;ctx.lineWidth=12;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(110,800);ctx.lineTo(110+360*q,800);ctx.stroke();}});
  inAt(t,A.bigger-.1,p=>{scaled(290,960,p,()=>label(0,0,'MORE FLAME',{size:46,col:C.orange,fg:'#fff'}));scaled(290,1060,p,()=>label(0,0,'= MORE WHISTLES',{size:46,col:C.orange,fg:'#fff'}));});
  inAt(t,A.dal6-.2,p=>scaled(290,1180,p,()=>label(0,0,'NOT FASTER DAL',{size:46,col:C.red,fg:'#fff'})));
  headline(t,'THE TWIST',a+.05,{y:280,col:C.red,fg:'#fff',size:110});}
function sFlame(t,a,b){bgStudio('#ECFCCB','#BEF264');const lv=t<A.low?1:lerp(1,.35,eIO(clamp(prog(t,A.low-.1,.5))));flame(360,1360,330,t,lv);cooker(360,1340,360,t,{steam:lv>.6?.6:.25,lift:0});
  thermo(830,1250,520,120,{col:C.red});
  inAt(t,A.low-.1,p=>scaled(360,640,p,()=>label(0,0,'AFTER 1ST WHISTLE: LOW',{size:42,col:C.navy,fg:'#fff'})));
  inAt(t,A.same-.1,p=>scaled(800,560,p,()=>label(0,0,'SAME 120°C',{size:44,col:C.red,fg:'#fff'})));
  inAt(t,A.gas-.1,p=>scaled(540,1420,p,()=>bigText(0,0,'LESS GAS',84,'#15803D',{stroke:'#fff'})));
  headline(t,'SMART COOKING',a+.05,{y:300,col:'#15803D',fg:'#fff',size:110});}
function sSafety(t,a,b){bgDark();const m=clamp(prog(t,A.melts-.1,.6));const pr=t<A.melts?clamp(prog(t,a,A.melts-a)):1-m;
  shake(t,A.froth,A.melts-A.froth,6*(t<A.melts?pr:0));cooker(480,1360,460,t,{blocked:1,plug:1,plugMelt:m});
  gauge(860,760,120,lerp(.5,.95,pr),pr>.6?'HIGH!':'');
  inAt(t,A.froth-.1,p=>scaled(400,560,p,()=>label(0,0,'DAL FROTH BLOCKS PIPE',{size:42,col:K.dal,fg:C.navy})));
  inAt(t,A.melts-.1,p=>scaled(360,680,p,()=>label(0,0,'SAFETY PLUG MELTS',{size:44,col:K.hot,fg:'#fff'})));
  inAt(t,A.escape-.1,p=>scaled(480,1230,p,()=>bigText(0,0,'STEAM ESCAPES SAFELY',64,'#fff',{stroke:C.navy})));
  note(540,1400,'Some cookers use a spring valve or a gasket-release slot as backup',{size:25,col:'rgba(255,255,255,.8)'});
  headline(t,'PLAN B',a+.05,{y:300,col:K.hot,fg:'#fff',size:120});}
function sPayoff(t,a,b){studio(t,{zoom:lerp(1.03,1.1,eIO(prog(t,a,b-a)))});photoHost(t,{x:800,y:760,sc:1.05,enter:a,poses:[[a,'explain'],[A.breathing-.4,'point']],exprs:[[a,'happy'],[A.breathing,'smirk']]});
  const wl=(Math.sin(t*7)>.4)?1:0;cooker(280,1240,300,t,{lift:wl,steam:.9});
  inAt(t,A.shouting-.1,p=>scaled(280,700,p,()=>label(0,0,'NOT SHOUTING',{size:44,col:'#fff',fg:C.navy})));
  inAt(t,A.breathing-.1,p=>scaled(280,800,p,()=>label(0,0,'BREATHING',{size:56,col:C.gold,fg:C.navy})));
  headline(t,'IT BREATHES',a+.05,{y:280,col:C.gold,fg:C.navy,size:110});dust(t,'rgba(255,255,255,.6)',30);}
