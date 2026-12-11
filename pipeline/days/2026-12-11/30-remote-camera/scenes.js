// ---------- reel 30: your TV remote flashes a light you can't see ----------
const K={ir:'#C084FC',irg:'rgba(192,132,252,',tv:'#0F172A',ok:'#22C55E',bad:'#F43F5E',sun:'#FBBF24'};
const aw=(w,li,last=0)=>{let r=null;for(const x of WORDS)if(x[3]===li&&norm(x[0])===norm(w)){r=x[1];if(!last)return r;}if(r!==null)return r;console.error('anchor missing',w,li);return LS(li);};
function remote(x,y,s,{rot=0,led=0,ledCol=K.ir}={}){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.shadowColor='rgba(0,0,0,.35)';ctx.shadowBlur=30;ctx.fillStyle='#1F2937';rr(-s*.17,-s*.5,s*.34,s,s*.12);ctx.fill();ctx.shadowBlur=0;
  ctx.fillStyle='#EF4444';ctx.beginPath();ctx.arc(-s*.07,-s*.38,s*.035,0,7);ctx.fill();
  for(let r=0;r<4;r++)for(let c=0;c<3;c++){ctx.fillStyle='#4B5563';ctx.beginPath();ctx.arc((c-1)*s*.09,-s*.2+r*s*.1,s*.03,0,7);ctx.fill();}
  ctx.fillStyle='#374151';ctx.beginPath();ctx.arc(0,s*.27,s*.08,0,7);ctx.fill();ctx.fillStyle='#111827';rr(-s*.06,-s*.52,s*.12,s*.04,s*.02);ctx.fill();
  if(led){ctx.shadowColor=ledCol;ctx.shadowBlur=70*led;ctx.fillStyle=ledCol;ctx.globalAlpha=led;ctx.beginPath();ctx.arc(0,-s*.52,s*.06,0,7);ctx.fill();ctx.beginPath();ctx.arc(0,-s*.52,s*.14,0,7);ctx.globalAlpha=led*.35;ctx.fill();}ctx.restore();}
function tv(x,y,w,{eye=0,ch='',on=1}={}){const h=w*.6;ctx.save();ctx.translate(x,y);ctx.fillStyle='#111827';rr(-w/2,-h/2,w,h,w*.03);ctx.fill();
  const g=ctx.createLinearGradient(0,-h/2,0,h/2);g.addColorStop(0,on?'#1D4ED8':'#0B1220');g.addColorStop(1,on?'#7C3AED':'#111827');ctx.fillStyle=g;rr(-w/2+w*.03,-h/2+w*.03,w-w*.06,h-w*.09,w*.015);ctx.fill();
  if(ch){ctx.font=`${w*.14}px Anton`;ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(ch,0,-w*.02);}
  ctx.fillStyle='#374151';ctx.fillRect(-w*.12,h/2,w*.24,w*.05);ctx.fillRect(-w*.22,h/2+w*.05,w*.44,w*.02);
  ctx.fillStyle=eye?K.ir:'#1F2937';if(eye){ctx.shadowColor=K.ir;ctx.shadowBlur=30*eye;}ctx.beginPath();ctx.arc(w*.4,h/2-w*.03,w*.018,0,7);ctx.fill();ctx.restore();}
function irBeam(x0,y0,x1,y1,t,a=1,col=K.irg){ctx.save();const d=Math.hypot(x1-x0,y1-y0),an=Math.atan2(y1-y0,x1-x0);ctx.translate(x0,y0);ctx.rotate(an);
  for(let i=0;i<6;i++){const q=((t*1.6+i/6)%1);ctx.strokeStyle=col+(a*(1-q*.6))+')';ctx.lineWidth=8;ctx.beginPath();ctx.arc(q*d,0,30+q*40,-.5,.5);ctx.stroke();}ctx.restore();}
function sunIcon(x,y,s,t){ctx.save();ctx.translate(x,y);ctx.rotate(t*.3);ctx.fillStyle=K.sun;for(let i=0;i<12;i++){ctx.rotate(Math.PI/6);ctx.fillRect(-s*.04,-s*.5,s*.08,s*.16);}ctx.beginPath();ctx.arc(0,0,s*.3,0,7);ctx.fill();ctx.restore();}
function person(x,y,s,col='#334155'){ctx.save();ctx.translate(x,y);ctx.fillStyle=col;ctx.beginPath();ctx.arc(0,-s*.38,s*.14,0,7);ctx.fill();rr(-s*.2,-s*.22,s*.4,s*.6,s*.12);ctx.fill();ctx.fillRect(-s*.16,s*.3,s*.12,s*.4);ctx.fillRect(s*.04,s*.3,s*.12,s*.4);ctx.restore();}
function flashRow(x,y,bits,t,a,s=56){bits.split('').forEach((b,i)=>{const p=clamp(prog(t,a+i*.07,.2));if(p<=0)return;ctx.save();ctx.globalAlpha=p;const X=x+(i-(bits.length-1)/2)*s*1.2;
  if(b==='1'){ctx.shadowColor=K.ir;ctx.shadowBlur=30;ctx.fillStyle=K.ir;}else ctx.fillStyle='#334155';ctx.beginPath();ctx.arc(X,y,s*.42,0,7);ctx.fill();ctx.shadowBlur=0;
  ctx.font=`${s*.6}px Anton`;ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(b,X,y+s);ctx.restore();});}
function camView(x,y,w,h,t,{flash=0,label:lb='SELFIE CAM'}={}){ctx.save();ctx.translate(x,y);ctx.fillStyle='#111827';rr(-w/2-14,-h/2-14,w+28,h+28,40);ctx.fill();
  ctx.fillStyle='#0B1020';rr(-w/2,-h/2,w,h,30);ctx.fill();ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=2;for(let i=1;i<3;i++){ctx.beginPath();ctx.moveTo(-w/2+w*i/3,-h/2);ctx.lineTo(-w/2+w*i/3,h/2);ctx.moveTo(-w/2,-h/2+h*i/3);ctx.lineTo(w/2,-h/2+h*i/3);ctx.stroke();}
  remote(0,h*.12,h*.7,{led:flash});ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(0,h/2+60,26,0,7);ctx.fill();ctx.font='30px Anton';ctx.fillStyle=C.gold;ctx.textAlign='center';ctx.fillText(lb,0,-h/2+40);ctx.restore();}
function buildScenes(){A={};
  A.flashes=aw('flashes',0);A.button=aw('button',0);A.seen=aw('seen',0);A.infrared=aw('infrared',1);A.red=aw('red',1);A.eyes=aw('eyes',1);
  A.pattern=aw('pattern',2);A.morse=aw('morse',2);A.ones=aw('ones',2);A.thirty=aw('thirty',3);A.second=aw('second',3);A.sunlight=aw('sunlight',4);A.listens=aw('listens',4);
  A.eye=aw('eye',5);A.channel=aw('channel',5);A.point=aw('point',6);A.brother=aw('brother',6);A.twist=aw('twist',7);A.camera=aw('camera',7);
  A.selfie=aw('selfie',8);A.press=aw('press',8);A.flashes2=aw('flashes',8);A.back=aw('back',9);A.front=aw('front',9);A.batteries=aw('batteries',9);
  A.fight=aw('fight',10);A.torch=aw('torch',10);A.talking=aw('talking',10);
  buildFromLines([sHook,sIR,sPattern,s38k,sSun,sEye,sBrother,sTwist,sSelfie,sFront,sPayoff],[1,0,0,0,0,0,0,1,0,0,1]);}
function sHook(t,a,b){studio(t,{zoom:lerp(1.12,1.03,eIO(prog(t,a,b-a))),dim:.1});photoHost(t,{x:790,y:780,sc:1.0,poses:[[0,'point'],[A.seen-.4,'shrug']],exprs:[[0,'surprised'],[A.seen-.4,'smirk']]});
  inAt(t,.05,p=>scaled(250,1080,p,()=>remote(0,0,380,{rot:.35,led:t>A.button&&Math.floor(t*8)%2?1:0})));inAt(t,.1,p=>scaled(330,690,p,()=>tv(0,0,380,{eye:.6})));
  if(t>A.button)irBeam(290,920,330,760,t,.9);headline(t,t<A.seen-.2?'YOUR REMOTE FLASHES':"YOU'VE NEVER SEEN IT",t<A.seen-.2?.05:A.seen-.2,{y:280,size:90,col:C.navy});dust(t);}
function sIR(t,a,b){bgDark();const x0=120,w=840,y=820;const cols=['#8B5CF6','#3B82F6','#22C55E','#FACC15','#F97316','#EF4444'];
  inAt(t,a+.05,p=>{ctx.globalAlpha=clamp(p);cols.forEach((c,i)=>{ctx.fillStyle=c;ctx.fillRect(x0+i*w*.12,y,w*.12+1,140);});ctx.globalAlpha=1;});
  inAt(t,A.red-.3,p=>{ctx.globalAlpha=clamp(p);const g=ctx.createLinearGradient(x0+w*.72,0,x0+w,0);g.addColorStop(0,'rgba(127,29,29,.9)');g.addColorStop(1,'rgba(30,10,30,.9)');ctx.fillStyle=g;ctx.fillRect(x0+w*.72,y,w*.28,140);
    ctx.setLineDash([14,10]);ctx.strokeStyle=K.ir;ctx.lineWidth=5;ctx.strokeRect(x0+w*.72,y,w*.28,140);ctx.setLineDash([]);ctx.globalAlpha=1;label(x0+w*.86,y+220,'INFRARED',{size:46,col:K.ir,fg:C.navy,a:clamp(p)});});
  inAt(t,a+.2,p=>label(x0+w*.36,y-80,'WHAT YOUR EYES SEE',{size:40,col:'#fff',fg:C.navy,a:clamp(p)}));
  inAt(t,A.eyes-.2,p=>scaled(540,1250,p,()=>{ctx.fillStyle='#fff';ctx.beginPath();ctx.ellipse(0,0,150,80,0,0,7);ctx.fill();ctx.fillStyle='#1E3A8A';ctx.beginPath();ctx.arc(0,0,55,0,7);ctx.fill();cross(150,-70,44,1);}));
  note(540,1100,'Remotes typically use ~940 nm near-infrared',{size:30,col:'rgba(255,255,255,.75)'});headline(t,"IT'S INFRARED",a+.05,{y:300,col:K.ir,fg:C.navy,size:110});}
function sPattern(t,a,b){bgStudio('#EDE9FE','#C4B5FD');inAt(t,a+.05,p=>scaled(200,900,p,()=>remote(0,0,330,{rot:Math.PI/2,led:Math.floor(t*6)%2?1:.2})));
  inAt(t,a+.2,p=>label(650,620,'VOLUME UP',{size:48,col:C.navy,a:clamp(p)}));flashRow(650,780,'10110010',t,a+.3,50);
  inAt(t,A.pattern,p=>label(650,1020,'CHANNEL DOWN',{size:48,col:C.navy,a:clamp(p)}));flashRow(650,1180,'10011101',t,A.pattern+.1,50);
  inAt(t,A.morse-.1,p=>scaled(540,1390,p,()=>label(0,0,'LIGHT MORSE CODE',{size:56,col:K.ir,fg:C.navy})));
  note(540,1295,'Illustrative codes; real protocols vary by brand',{size:28,col:'rgba(15,23,42,.65)'});headline(t,'EACH BUTTON = A CODE',a+.05,{y:300,col:'#6D28D9',fg:'#fff',size:92});}
function s38k(t,a,b){bgDark();counter(540,820,0,38000,t,A.thirty-.1,1.2,v=>Math.round(v).toLocaleString('en-US'),220,K.ir,{stroke:'#0B0D1E'});
  inAt(t,A.second-.3,p=>label(540,1010,'FLICKERS PER SECOND',{size:56,col:'#fff',fg:C.navy,a:clamp(p)}));
  inAt(t,a+.3,p=>{ctx.globalAlpha=clamp(p);ctx.strokeStyle=K.ir;ctx.lineWidth=5;ctx.beginPath();for(let i=0;i<=600;i++){const u=i/600,burst=Math.floor(u*4+t)%2===0,v=burst?(Math.floor(u*160)%2):0;const X=120+u*840,Y=1300-v*120;i?ctx.lineTo(X,Y):ctx.moveTo(X,Y);}ctx.stroke();ctx.globalAlpha=1;});
  headline(t,'INSIDE EVERY FLASH',a+.05,{y:300,col:K.ir,fg:C.navy,size:96});}
function sSun(t,a,b){bgStudio('#FEF3C7','#FDE68A');inAt(t,a+.05,p=>scaled(230,700,p,()=>sunIcon(0,0,300,t)));
  if(t>a+.3)for(let i=0;i<4;i++){ctx.save();ctx.globalAlpha=.6;ctx.strokeStyle='#F59E0B';ctx.lineWidth=6;ctx.beginPath();for(let k=0;k<=60;k++){const u=k/60;ctx.lineTo(330+u*380,720+i*60+Math.sin(u*20+t*6+i)*14);}ctx.stroke();ctx.restore();}
  inAt(t,a+.2,p=>scaled(820,840,p,()=>tv(0,0,380,{eye:1})));inAt(t,a+.4,p=>label(520,1080,'RANDOM IR NOISE',{size:44,col:'#B45309',fg:'#fff',a:clamp(p)}));
  inAt(t,A.listens-.2,p=>scaled(540,1300,p,()=>label(0,0,'TV LISTENS ONLY FOR 38 kHz',{size:52,col:C.navy})));headline(t,'WHY SO FAST?',a+.05,{y:300,col:'#B45309',fg:'#fff',size:110});}
function sEye(t,a,b){bgDark();const on=t>A.channel;inAt(t,a+.05,p=>scaled(540,820,p,()=>tv(0,0,760,{eye:1,ch:on?'CH 7':'CH 6'})));
  inAt(t,A.eye-.2,p=>{ctx.strokeStyle=C.gold;ctx.lineWidth=6;ctx.beginPath();ctx.arc(540+760*.4,820+760*.3-22,40+10*Math.sin(t*6),0,7);ctx.stroke();label(760,1170,'IR SENSOR',{size:46,col:C.gold,fg:C.navy,a:clamp(p)});});
  if(t>a+.2&&!on)irBeam(300,1400,800,1100,t,.8);inAt(t,A.channel,p=>scaled(540,1340,p,()=>tick(0,0,60,1)));headline(t,"THE TV'S TINY EYE",a+.05,{y:300,col:K.ir,fg:C.navy,size:100});}
function sBrother(t,a,b){bgStudio('#E0F2FE','#93C5FD');inAt(t,a+.05,p=>scaled(830,760,p,()=>tv(0,0,340,{eye:.5})));inAt(t,a+.05,p=>scaled(170,1050,p,()=>remote(0,0,280,{rot:.9,led:Math.floor(t*8)%2?1:.2})));
  const blk=t>A.brother-.3;irBeam(260,1000,blk?470:700,blk?960:820,t,.9);
  inAt(t,A.brother-.3,p=>scaled(560,980,p,()=>person(0,0,420,'#1E293B')));inAt(t,A.brother,p=>label(560,1360,'SIGNAL BLOCKED',{size:54,col:K.bad,fg:'#fff',a:clamp(p)}));
  inAt(t,A.brother+.2,p=>scaled(560,700,p,()=>bubble(0,0,300,100,'"Move!"',{size:46})));headline(t,'POINT IT. ALWAYS.',a+.05,{y:300,col:'#0369A1',fg:'#fff',size:104});}
function sTwist(t,a,b){studio(t,{zoom:1.05,dim:.1});photoHost(t,{x:760,y:770,sc:1.02,enter:a,poses:[[a,'point'],[A.camera,'explainWide']],exprs:[[a,'suspicious'],[A.camera-.2,'excited']]});
  inAt(t,A.camera-.3,p=>scaled(260,860,p,()=>phone(0,0,440,{glow:.7})));inAt(t,A.camera,p=>scaled(260,1150,p,()=>label(0,0,'SEES INFRARED',{size:46,col:K.ir,fg:C.navy})));
  headline(t,t<A.camera-.3?'THE TWIST':'YOUR CAMERA SEES IT',t<A.camera-.3?a+.05:A.camera-.3,{y:280,col:C.red,fg:'#fff',size:92});}
function sSelfie(t,a,b){bgDark();const fl=t>A.press?(Math.floor(t*7)%2?1:.35):0;inAt(t,a+.05,p=>scaled(540,860,p,()=>camView(0,0,560,760,t,{flash:fl})));
  inAt(t,A.press-.2,p=>label(540,1400,'PRESS ANY BUTTON',{size:50,col:'#fff',fg:C.navy,a:clamp(p)}));
  if(t>A.flashes2-.1)bigText(870,600,'FLASH!',90,K.ir,{stroke:'#0B0D1E',sc:lerp(1.3,1,clamp(prog(t,A.flashes2,.3)))});headline(t,'TRY IT NOW',a+.05,{y:300,col:C.gold,fg:C.navy,size:112});}
function sFront(t,a,b){bgStudio('#F1F5F9','#CBD5E1');inAt(t,a+.05,p=>scaled(290,860,p,()=>camView(0,0,340,480,t,{flash:0,label:'BACK CAM'})));inAt(t,A.back,p=>cross(290,1150,50,clamp(p)));
  inAt(t,A.front-.3,p=>scaled(790,860,p,()=>camView(0,0,340,480,t,{flash:Math.floor(t*7)%2?1:.35,label:'FRONT CAM'})));inAt(t,A.front,p=>tick(790,1150,50,clamp(p)));
  inAt(t,A.batteries-.3,p=>scaled(540,1320,p,()=>label(0,0,'NO FLASH? CHECK BATTERIES',{size:52,col:C.navy})));
  note(540,1225,'Many back cameras filter infrared; results vary by phone',{size:28,col:'rgba(15,23,42,.65)'});headline(t,'USE THE FRONT CAM',a+.05,{y:300,col:'#334155',fg:'#fff',size:100});}
function sPayoff(t,a,b){studio(t,{zoom:lerp(1.03,1.1,eIO(prog(t,a,b-a)))});photoHost(t,{x:540,y:740,sc:1.1,enter:a,poses:[[a,'explain'],[A.torch-.5,'explainWide']],exprs:[[a,'happy'],[A.torch-.4,'excited']]});
  inAt(t,A.torch-.2,p=>scaled(170,820,p,()=>remote(0,0,280,{rot:.3,led:Math.floor(t*7)%2?1:.3})));
  if(t<A.torch-.3)headline(t,'REMOTE FIGHT?',a+.05,{y:270,size:104,col:C.navy});else headline(t,'A TINY TORCH,\nTALKING IN FLASHES',A.torch-.3,{y:270,col:C.gold,fg:C.navy,size:88});dust(t,'rgba(220,180,255,.7)',40);}
