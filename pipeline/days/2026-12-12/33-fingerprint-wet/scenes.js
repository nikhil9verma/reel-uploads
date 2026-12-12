// ---------- reel 33: why your fingerprint sensor fails when your finger is wet ----------
const K={ridge:'#F59E0B',skin:'#FDBA74',plate:'#94A3B8',chg:'#22D3EE',water:'#3B82F6',bad:'#F43F5E',ok:'#22C55E',chip:'#A855F7'};
const aw=(w,li,last=0)=>{let r=null;for(const x of WORDS)if(x[3]===li&&norm(x[0])===norm(w)){r=x[1];if(!last)return r;}if(r!==null)return r;console.error('anchor missing',w,li);return LS(li);};
function bigPhone(x,y,h,fn){ctx.save();ctx.translate(x,y);const w=h*.5;ctx.shadowColor='rgba(0,0,0,.35)';ctx.shadowBlur=40;ctx.fillStyle='#111827';rr(-w/2,-h/2,w,h,h*.07);ctx.fill();ctx.shadowBlur=0;
  ctx.fillStyle='#1E293B';rr(-w/2+h*.02,-h/2+h*.02,w-h*.04,h-h*.04,h*.055);ctx.fill();ctx.save();rr(-w/2+h*.02,-h/2+h*.02,w-h*.04,h-h*.04,h*.055);ctx.clip();fn(w,h);ctx.restore();ctx.restore();}
function fprint(x,y,s,p,col=K.ridge,lw){ctx.save();ctx.translate(x,y);ctx.strokeStyle=col;ctx.lineWidth=lw||s*.03;ctx.lineCap='round';for(let i=1;i<=8;i++){const r=s*.06*i;ctx.beginPath();ctx.ellipse(0,s*.04*(i%2),r*.8,r,0,Math.PI*(1.05+i*.02),Math.PI*(1.05+i*.02)+Math.PI*1.75*clamp(p*1.2-i*.04));ctx.stroke();}ctx.restore();}
const fpv=(i,j)=>{const dx=i-7.5,dy=(j-9)*0.85;return Math.sin(Math.sqrt(dx*dx+dy*dy)*1.6+Math.atan2(dy,dx)*.5)>0;};
function pixMap(x,y,cell,p,{wet=0}={}){ctx.save();ctx.translate(x,y);const n=16,m=18;for(let i=0;i<n;i++)for(let j=0;j<m;j++){const k=(i+j*n)/(n*m);if(k>p)continue;const on=fpv(i,j);
  ctx.fillStyle=wet?(Math.sin(i*3.1+j*1.7)>.6?'#1E40AF':'#2563EB'):(on?K.ridge:'#1E293B');ctx.fillRect(-n*cell/2+i*cell,-m*cell/2+j*cell,cell-2,cell-2);}ctx.restore();}
function section(x,y,w,t,{water=0,charge=0}={}){ctx.save();ctx.translate(x,y);const n=10,pw=w/n;
  for(let i=0;i<n;i++){ctx.fillStyle=K.plate;rr(-w/2+i*pw+6,40,pw-12,36,8);ctx.fill();if(charge){const ridge=i%2===0;ctx.fillStyle=ridge?K.chg:'rgba(34,211,238,.25)';ctx.beginPath();ctx.arc(-w/2+i*pw+pw/2,100,ridge?14:8,0,7);ctx.fill();}}
  ctx.fillStyle=K.skin;ctx.beginPath();ctx.moveTo(-w/2,-200);for(let i=0;i<=n*8;i++){const xx=-w/2+i*pw/8;const ph=(i/8)%2;const yy=ph<1?36-Math.sin(ph*Math.PI)*8:36-Math.sin((ph-1)*Math.PI)*60;ctx.lineTo(xx,yy);}ctx.lineTo(w/2,-200);ctx.closePath();ctx.fill();
  if(water>0){ctx.globalAlpha=.85*water;ctx.fillStyle=K.water;for(let i=0;i<n;i++){if(i%2===1){ctx.beginPath();ctx.moveTo(-w/2+i*pw,38);for(let k=0;k<=8;k++){ctx.lineTo(-w/2+i*pw+k*pw/8,36-Math.sin(k/8*Math.PI)*60*water);}ctx.closePath();ctx.fill();}}ctx.globalAlpha=1;}
  ctx.restore();}
function camIcon(x,y,s){ctx.save();ctx.translate(x,y);ctx.fillStyle='#334155';rr(-s/2,-s*.32,s,s*.64,s*.1);ctx.fill();rr(-s*.18,-s*.44,s*.36,s*.16,s*.05);ctx.fill();ctx.fillStyle='#0F172A';ctx.beginPath();ctx.arc(0,0,s*.22,0,7);ctx.fill();ctx.fillStyle='#64748B';ctx.beginPath();ctx.arc(0,0,s*.12,0,7);ctx.fill();ctx.restore();}
function bolt(x,y,s,col=K.chg){ctx.save();ctx.translate(x,y);ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(s*.1,-s*.5);ctx.lineTo(-s*.25,s*.05);ctx.lineTo(0,s*.05);ctx.lineTo(-s*.1,s*.5);ctx.lineTo(s*.25,-s*.08);ctx.lineTo(0,-s*.08);ctx.closePath();ctx.fill();ctx.restore();}
function chip(x,y,s,col=K.chip){ctx.save();ctx.translate(x,y);ctx.fillStyle='#334155';for(let i=0;i<5;i++){ctx.fillRect(-s*.4+i*s*.2-4,-s*.62,8,s*1.24);ctx.fillRect(-s*.62,-s*.4+i*s*.2-4,s*1.24,8);}ctx.fillStyle='#0F172A';rr(-s/2,-s/2,s,s,s*.1);ctx.fill();ctx.strokeStyle=col;ctx.lineWidth=6;rr(-s/2,-s/2,s,s,s*.1);ctx.stroke();ctx.restore();}
function drop(x,y,s){ctx.save();ctx.translate(x,y);ctx.fillStyle='rgba(59,130,246,.85)';ctx.beginPath();ctx.moveTo(0,-s);ctx.quadraticCurveTo(s*.8,0,0,s*.6);ctx.quadraticCurveTo(-s*.8,0,0,-s);ctx.fill();ctx.restore();}
function buildScenes(){A={};
  A.touch=aw('touch',0);A.fails=aw('fails',0);A.wet=aw('wet',0);A.cameras=aw('cameras',1);A.measure=aw('measure',1);A.charges=aw('charges',1);
  A.ridges=aw('ridges',2);A.valleys=aw('valleys',2);A.grid=aw('grid',3);A.thousands=aw('thousands',3);A.touch3=aw('touch',3);A.air=aw('air',3);
  A.changes=aw('changes',4);A.map=aw('map',4);A.water=aw('water',5);A.fills=aw('fills',5);A.same=aw('same',5);A.gone=aw('gone',5);
  A.light=aw('light',6);A.photograph=aw('photograph',6);A.sound=aw('sound',6);A.twist=aw('twist',7);A.picture=aw('picture',7);
  A.points=aw('points',8);A.math=aw('math',8);A.secure=aw('secure',8);A.apps=aw('apps',8);A.apple=aw('apple',9);A.never=aw('never',9);
  A.dry=aw('dry',10);A.pattern=aw('pattern',10);A.picture10=aw('picture',10);
  buildFromLines([sHook,sNotCam,sRidges,sGrid,sMap,sWater,sInDisplay,sTwist,sMath,sNever,sPayoff],[1,0,0,0,0,0,0,1,0,0,1]);}
function sHook(t,a,b){studio(t,{zoom:lerp(1.12,1.03,eIO(prog(t,a,b-a))),dim:.15});photoHost(t,{x:800,y:800,sc:.98,poses:[[0,'point'],[A.wet-.4,'shrug']],exprs:[[0,'happy'],[A.fails-.2,'surprised'],[A.wet,'suspicious']]});
  inAt(t,.05,p=>scaled(320,800,p,()=>bigPhone(0,0,520,(w,h)=>{const ok=t<A.fails;ctx.fillStyle=ok?'rgba(34,197,94,.25)':'rgba(244,63,94,.25)';ctx.beginPath();ctx.arc(0,h*.28,w*.2,0,7);ctx.fill();fprint(0,h*.28,w*.5,1,ok?K.ok:K.bad);
    ctx.font='600 26px Mont';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText(ok?'Unlocked':'Try again',0,-h*.2);})));
  if(t>A.wet-.3){drop(250,640,30);drop(390,700,24);drop(310,760,20);}inAt(t,A.fails,p=>cross(470,600,44,clamp(p)));
  headline(t,'WET FINGER = FAIL?',.05,{y:280,size:100,col:C.navy});dust(t);}
function sNotCam(t,a,b){bgDark();inAt(t,a+.05,p=>scaled(320,800,p,()=>camIcon(0,0,260)));inAt(t,A.cameras,p=>cross(320,800,90,clamp(p)));
  inAt(t,A.measure-.2,p=>scaled(780,800,p,()=>{bolt(0,0,260);}));inAt(t,A.charges-.2,p=>scaled(540,1220,p,()=>label(0,0,'TINY ELECTRIC CHARGES',{size:56,col:K.chg,fg:C.navy})));
  note(540,1330,'Capacitive sensors: the common side / back / home-button type',{size:26,col:'rgba(255,255,255,.75)'});headline(t,'NOT A CAMERA',a+.05,{y:300,col:K.bad,fg:'#fff',size:112});}
function sRidges(t,a,b){bgStudio('#FFEDD5','#FDBA74');inAt(t,a+.05,p=>scaled(540,820,p,()=>{ctx.fillStyle='#FED7AA';ctx.beginPath();ctx.ellipse(0,0,300,360,0,0,7);ctx.fill();fprint(0,0,560,clamp(prog(t,a,1.5)),'#C2410C',12);}));
  inAt(t,A.ridges-.1,p=>label(250,1250,'RIDGES',{size:56,col:'#C2410C',fg:'#fff',a:clamp(p)}));inAt(t,A.valleys-.1,p=>label(800,1250,'VALLEYS',{size:56,col:C.navy,fg:'#fff',a:clamp(p)}));
  headline(t,'ZOOM IN',a+.05,{y:300,col:'#C2410C',fg:'#fff',size:120});}
function sGrid(t,a,b){bgDark();inAt(t,a+.05,p=>scaled(540,820,p,()=>section(0,0,900,t,{charge:t>A.touch3})));
  inAt(t,A.grid,p=>label(540,1100,'METAL PLATES',{size:46,col:K.plate,fg:C.navy,a:clamp(p)}));
  inAt(t,A.thousands-.1,p=>scaled(540,1220,p,()=>label(0,0,'THOUSANDS OF THEM',{size:46,col:C.gold,fg:C.navy})));
  inAt(t,A.touch3,p=>label(280,990,'RIDGE = TOUCH',{size:38,col:K.chg,fg:C.navy,a:clamp(p)}));inAt(t,A.air-.2,p=>label(800,990,'VALLEY = AIR GAP',{size:38,col:'#fff',fg:C.navy,a:clamp(p)}));
  headline(t,'INSIDE THE SENSOR',a+.05,{y:300,col:K.chg,fg:C.navy,size:104});}
function sMap(t,a,b){bgDark();pixMap(540,840,40,clamp(prog(t,a+.1,Math.max(1,A.map-a))));
  inAt(t,A.map,p=>scaled(540,1300,p,()=>label(0,0,'A MAP OF YOUR RIDGES',{size:54,col:K.ridge,fg:C.navy})));headline(t,'CHARGE → MAP',a+.05,{y:300,col:K.ridge,fg:C.navy,size:110});}
function sWater(t,a,b){bgDark();const wp=clamp(prog(t,A.fills-.2,1));section(540,700,900,t,{water:wp,charge:wp<.5});
  if(t<A.same){pixMap(540,1110,18,1);}else{pixMap(540,1110,18,1,{wet:1});}
  inAt(t,A.water-.2,p=>{drop(160,460,40);drop(920,470,34);});
  inAt(t,A.gone-.15,p=>scaled(540,1110,p,()=>bigText(0,0,'MAP GONE',130,K.bad,{stroke:'#fff'})));headline(t,'NOW ADD WATER',a+.05,{y:300,col:K.water,fg:'#fff',size:110});}
function sInDisplay(t,a,b){bgStudio('#E0E7FF','#A5B4FC');bigPhone(540,820,760,(w,h)=>{const g=ctx.createRadialGradient(0,h*.3,5,0,h*.3,w*.3);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(1,'rgba(255,255,255,0)');if(t>A.light-.2){ctx.fillStyle=g;ctx.fillRect(-w/2,0,w,h/2);}
    fprint(0,h*.3,w*.4,1,'#fff');if(t>A.sound-.2){ctx.strokeStyle='#F472B6';ctx.lineWidth=5;for(let i=0;i<3;i++){const r=((t*120+i*50)%150)+30;ctx.globalAlpha=1-r/180;ctx.beginPath();ctx.arc(0,h*.3,r,Math.PI*1.1,Math.PI*1.9);ctx.stroke();}ctx.globalAlpha=1;}});
  inAt(t,A.photograph-.2,p=>scaled(250,1330,p,()=>label(0,0,'LIGHT + CAMERA',{size:42,col:C.navy})));inAt(t,A.sound-.2,p=>scaled(820,1330,p,()=>label(0,0,'OR SOUND',{size:42,col:'#DB2777',fg:'#fff'})));
  headline(t,'IN-DISPLAY SENSORS',a+.05,{y:300,col:'#4338CA',fg:'#fff',size:100});}
function sTwist(t,a,b){studio(t,{zoom:1.05,dim:.15});photoHost(t,{x:780,y:780,sc:1.0,enter:a,poses:[[a,'point'],[A.picture-.3,'shrug']],exprs:[[a,'suspicious'],[A.picture,'surprised']]});
  inAt(t,A.picture-.4,p=>scaled(270,760,p,()=>{ctx.fillStyle='#fff';rr(-170,-210,340,420,16);ctx.fill();ctx.fillStyle='#FED7AA';rr(-145,-185,290,370,10);ctx.fill();fprint(0,0,300,1,'#C2410C',8);cross(0,0,120,clamp(prog(t,A.picture,.4)));}));
  inAt(t,A.picture,p=>label(270,1030,'NO PHOTO STORED',{size:44,col:K.bad,fg:'#fff',a:clamp(p)}));headline(t,'THE TWIST',a+.05,{y:280,col:C.red,fg:'#fff',size:110});}
function sMath(t,a,b){bgDark();const pts=[[-90,-120],[60,-80],[-40,10],[110,40],[-120,110],[30,140],[80,-170]];
  inAt(t,a+.05,p=>scaled(270,780,p,()=>{fprint(0,0,420,1,'rgba(245,158,11,.5)',8);pts.forEach(([x,y],i)=>{if(t>a+.2+i*.1){ctx.fillStyle=C.gold;ctx.beginPath();ctx.arc(x,y,14,0,7);ctx.fill();}});}));
  inAt(t,A.points,p=>label(270,1060,'KEY POINTS',{size:44,col:C.gold,fg:C.navy,a:clamp(p)}));
  inAt(t,A.math-.1,p=>{ctx.save();ctx.globalAlpha=clamp(p);ctx.font='700 40px Mont';ctx.fillStyle='#fff';ctx.textAlign='center';['0x3F A1','9C 07 E4','5B 2D 88'].forEach((s,i)=>ctx.fillText(s,560,700+i*60));ctx.restore();});
  inAt(t,A.secure-.2,p=>scaled(830,780,p,()=>{chip(0,0,190);padlock(0,0,80,{col:K.chip});}));inAt(t,A.secure,p=>label(830,1000,'SECURE CHIP',{size:42,col:K.chip,fg:'#fff',a:clamp(p)}));
  inAt(t,A.apps-.1,p=>scaled(540,1250,p,()=>label(0,0,'APPS CAN\'T OPEN IT',{size:54,col:K.bad,fg:'#fff'})));headline(t,'SAVED AS MATH',a+.05,{y:300,col:C.gold,fg:C.navy,size:110});}
function sNever(t,a,b){bgStudio('#DCFCE7','#86EFAC');inAt(t,a+.05,p=>scaled(540,900,p,()=>bigPhone(0,0,560,(w,h)=>{chip(0,0,110);padlock(0,0,50,{col:K.chip});})));
  inAt(t,A.apple-.1,p=>scaled(540,520,p,()=>label(0,0,'APPLE  •  GOOGLE',{size:50,col:C.navy})));
  inAt(t,A.never-.2,p=>scaled(860,700,p,()=>{ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(-40,10,50,0,7);ctx.arc(10,-15,60,0,7);ctx.arc(60,10,45,0,7);ctx.fill();cross(10,0,50,1);}));
  inAt(t,A.never,p=>scaled(540,1300,p,()=>label(0,0,'NEVER LEAVES YOUR PHONE',{size:52,col:'#166534',fg:'#fff'})));
  note(540,1380,'Apple Touch ID privacy page; Android biometric security docs',{size:26});headline(t,'STAYS ON THE PHONE',a+.05,{y:300,col:'#166534',fg:'#fff',size:100});}
function sPayoff(t,a,b){studio(t,{zoom:lerp(1.03,1.1,eIO(prog(t,a,b-a)))});photoHost(t,{x:560,y:740,sc:1.1,enter:a,poses:[[a,'explain'],[A.pattern-.5,'explainWide']],exprs:[[a,'happy'],[A.pattern,'smirk']]});
  inAt(t,A.pattern-.2,p=>scaled(170,780,p,()=>{ctx.fillStyle='rgba(255,255,255,.92)';ctx.beginPath();ctx.arc(0,0,130,0,7);ctx.fill();fprint(0,0,220,1,K.ridge,8);}));
  if(t<A.pattern-.3)headline(t,'DRY IT. RELAX.',a+.05,{y:270,size:100,col:C.navy});else headline(t,'PATTERN,\nNOT PICTURE',A.pattern-.3,{y:270,col:C.gold,fg:C.navy,size:96});dust(t,'rgba(255,220,140,.7)',40);}
