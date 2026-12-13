// ---------- reel 36: why your screen goes black when the phone touches your ear (proximity sensor) ----------
const K={ir:'#F43F5E',ok:'#22C55E',bad:'#EF4444',skin:'#E8B48A',skinD:'#C98B5A',ultra:'#38BDF8',ai:'#A78BFA'};
const aw=(w,li,last=0)=>{let r=null;for(const x of WORDS)if(x[3]===li&&norm(x[0])===norm(w)){r=x[1];if(!last)return r;}if(r!==null)return r;console.error('anchor missing',w,li);return LS(li);};
function callPhone(x,y,h,{dark=0,flash=-1,t=0,name='Mummy'}={}){ctx.save();ctx.translate(x,y);const w=h*.5;ctx.shadowColor='rgba(0,0,0,.35)';ctx.shadowBlur=40;ctx.fillStyle='#111827';rr(-w/2,-h/2,w,h,h*.07);ctx.fill();ctx.shadowBlur=0;
  ctx.fillStyle='#0F766E';rr(-w/2+h*.02,-h/2+h*.02,w-h*.04,h-h*.04,h*.055);ctx.fill();
  ctx.fillStyle='#374151';rr(-w*.12,-h/2+h*.035,w*.24,h*.016,h*.008);ctx.fill();ctx.fillStyle='#1F2937';ctx.beginPath();ctx.arc(w*.22,-h/2+h*.043,h*.012,0,7);ctx.fill();
  ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=`700 ${h*.06}px Mont`;ctx.fillText(name,0,-h*.28);ctx.font=`500 ${h*.035}px Mont`;ctx.fillText('0'+Math.floor(2+t/60)+':'+String(Math.floor(14+t)%60).padStart(2,'0'),0,-h*.21);
  ctx.fillStyle='#CCFBF1';ctx.beginPath();ctx.arc(0,-h*.06,h*.09,0,7);ctx.fill();ctx.fillStyle='#0F766E';ctx.beginPath();ctx.arc(0,-h*.085,h*.035,0,7);ctx.fill();ctx.beginPath();ctx.arc(0,-h*.0,h*.055,Math.PI,0);ctx.fill();
  const bl=[['Mute',-w*.28,h*.16],['Keypad',0,h*.16],['Speaker',w*.28,h*.16]];bl.forEach(([s,bx,by],i)=>{ctx.fillStyle=flash===i?'#FDE047':'rgba(255,255,255,.2)';ctx.beginPath();ctx.arc(bx,by,h*.05,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.font=`500 ${h*.022}px Mont`;ctx.fillText(s,bx,by+h*.075);});
  ctx.fillStyle=flash===3?'#FDE047':K.bad;ctx.beginPath();ctx.arc(0,h*.36,h*.06,0,7);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=h*.012;ctx.beginPath();ctx.moveTo(-h*.03,h*.36);ctx.lineTo(h*.03,h*.36);ctx.stroke();
  if(dark>0){ctx.fillStyle=`rgba(0,0,0,${dark})`;rr(-w/2+h*.02,-h/2+h*.02,w-h*.04,h-h*.04,h*.055);ctx.fill();}ctx.restore();}
function ear(x,y,s,flip=1){ctx.save();ctx.translate(x,y);ctx.scale(flip,1);ctx.fillStyle=K.skin;ctx.beginPath();ctx.ellipse(0,0,s*.55,s,0,0,7);ctx.fill();ctx.strokeStyle=K.skinD;ctx.lineWidth=s*.09;ctx.beginPath();ctx.arc(-s*.05,-s*.15,s*.33,-1.2,2.3);ctx.stroke();
  ctx.beginPath();ctx.ellipse(-s*.08,s*.25,s*.12,s*.16,0,0,7);ctx.fillStyle=K.skinD;ctx.fill();ctx.restore();}
function sideTop(x,y,s){ctx.save();ctx.translate(x,y);ctx.fillStyle='#111827';rr(-s*.12,-s*.6,s*.24,s*1.2,s*.06);ctx.fill();ctx.fillStyle='#334155';rr(s*.06,-s*.5,s*.05,s*.12,s*.02);ctx.fill();ctx.fillStyle=K.ir;ctx.beginPath();ctx.arc(s*.12,-s*.44,s*.03,0,7);ctx.fill();ctx.restore();}
function irPulses(x0,y0,x1,y1,t,{col=K.ir,n=4,back=0}={}){ctx.save();for(let i=0;i<n;i++){const ph=((t*1.3+i/n)%1);const xx=lerp(x0,x1,ph),yy=lerp(y0,y1,ph);ctx.globalAlpha=1-ph*.6;ctx.fillStyle=col;ctx.beginPath();ctx.arc(xx,yy,14,0,7);ctx.fill();
    if(back){const xb=lerp(x1,x0,ph),yb=lerp(y1,y0,ph)+40;ctx.fillStyle='#FDBA74';ctx.beginPath();ctx.arc(xb,yb,12,0,7);ctx.fill();}}ctx.restore();}
function soundArcs(x,y,t,col=K.ultra,dir=1){ctx.save();ctx.strokeStyle=col;ctx.lineWidth=7;for(let i=0;i<4;i++){const r=((t*140+i*45)%180)+30;ctx.globalAlpha=1-r/210;ctx.beginPath();ctx.arc(x,y,r,dir>0?-0.7:Math.PI-0.7,dir>0?0.7:Math.PI+0.7);ctx.stroke();}ctx.restore();}
function ruler(x,y,w,p){ctx.save();ctx.translate(x,y);ctx.fillStyle='#FDE68A';rr(-w/2,-40,w,80,8);ctx.fill();ctx.fillStyle='#92400E';for(let i=0;i<=10;i++){const xx=-w/2+20+i*(w-40)/10;ctx.fillRect(xx-2,-40,4,i%5===0?40:22);if(i%5===0){ctx.font='700 26px Mont';ctx.textAlign='center';ctx.fillText(i/2+'',xx,28);}}
  ctx.fillStyle=K.ir;ctx.fillRect(-w/2+20,-48,(w-40)*clamp(p),8);ctx.restore();}
function buildScenes(){A={};
  A.call=aw('call',0);A.ear=aw('ear',0);A.black=aw('black',0);A.cheek=aw('cheek',0);A.press=aw('press',0);
  A.mute=aw('mute',1);A.hang=aw('hang',1);A.dial=aw('dial',1);A.top=aw('top',2);A.tiny=aw('tiny',2);A.noticed=aw('noticed',2);
  A.fires=aw('fires',3);A.invisible=aw('invisible',3);A.pulse=aw('pulse',3);A.nothing=aw('nothing',4);A.away=aw('away',4);A.close4=aw('close',4);A.bounces=aw('bounces',4);
  A.more=aw('more',5);A.screen=aw('screen',5);A.touch=aw('touch',5);A.near=aw('near',6);A.few=aw('few',6);A.centimetres=LS(6)+1.5;
  A.twist=aw('twist',7);A.skip=aw('skip',7);A.ultrasound=aw('ultrasound',8);A.motion=aw('motion',8);A.ai=aw('ai',8);A.guess=aw('guess',8);
  A.try=aw('try',9);A.cover=aw('cover',9);A.watch=aw('watch',9);A.die=aw('die',9);A.light=aw('light',10);A.sound=aw('sound',10);
  buildFromLines([sHook,sCheek,sSensor,sIR,sBounce,sOff,sCm,sTwist,sUltra,sTry,sPayoff],[1,0,0,0,0,0,0,1,0,0,1]);}
function sHook(t,a,b){studio(t,{zoom:lerp(1.12,1.03,eIO(prog(t,a,b-a))),dim:.15});photoHost(t,{x:820,y:800,sc:.98,poses:[[0,'point'],[A.cheek-.3,'shrug']],exprs:[[0,'happy'],[A.black,'surprised'],[A.cheek,'suspicious']]});
  const d=clamp(prog(t,A.black-.2,.3));const mv=eIO(clamp(prog(t,A.ear-.4,.6)));
  ear(330,760,170);scaled(lerp(330,330,mv),lerp(1050,830,mv),1,()=>callPhone(0,0,520,{dark:d,t}));
  headline(t,t<A.black?'ON A CALL...':'WHO TURNED IT OFF?',.05,{y:280,size:104,col:C.navy});dust(t);}
function sCheek(t,a,b){bgDark();const fl=t>A.dial?3:t>A.hang?3:t>A.mute?0:-1;const bump=Math.sin(t*9)*18;
  callPhone(540,860,820,{flash:(t>A.dial)?1:fl,t});ctx.save();ctx.globalAlpha=.85;ctx.fillStyle=K.skin;ctx.beginPath();ctx.ellipse(560+bump,880,330,240,.2,0,7);ctx.fill();ctx.restore();
  inAt(t,A.mute-.1,p=>scaled(250,560,p,()=>label(0,0,'MUTE!',{size:52,col:C.gold,fg:C.navy})));
  inAt(t,A.hang-.1,p=>scaled(830,560,p,()=>label(0,0,'HANG UP!',{size:52,col:K.bad,fg:'#fff'})));
  inAt(t,A.dial-.1,p=>scaled(540,1340,p,()=>label(0,0,'DIALLING 9-9-9...',{size:52,col:'#fff',fg:C.navy})));
  headline(t,'CHEEK CHAOS',a+.05,{y:300,col:K.bad,fg:'#fff',size:116});}
function sSensor(t,a,b){bgStudio('#E0F2FE','#7DD3FC');const z=eIO(clamp(prog(t,a+.2,1.4)));
  ctx.save();ctx.translate(540,lerp(820,1250,z));ctx.scale(lerp(1,2.2,z),lerp(1,2.2,z));callPhone(0,0,700,{t});ctx.restore();
  inAt(t,A.tiny-.2,p=>{const r=lerp(140,90,clamp(p));ctx.save();ctx.strokeStyle=C.red;ctx.lineWidth=10;ctx.beginPath();ctx.arc(540+0.22*350*2.2,1250-350*2.2+0.043*700*2.2,r,0,7);ctx.stroke();ctx.restore();});
  inAt(t,A.noticed-.3,p=>scaled(540,520,p,()=>label(0,0,'PROXIMITY SENSOR',{size:60,col:C.red,fg:'#fff'})));
  headline(t,'HIDING UP TOP',a+.05,{y:300,col:C.navy,fg:'#fff',size:112});}
function sIR(t,a,b){bgDark();sideTop(250,850,600);if(t>A.fires-.1)irPulses(330,600,960,600,t,{n:5});
  inAt(t,A.invisible-.1,p=>scaled(650,780,p,()=>label(0,0,'INFRARED LIGHT',{size:58,col:K.ir,fg:'#fff'})));
  inAt(t,A.invisible+.2,p=>scaled(650,900,p,()=>{ctx.fillStyle='#fff';ctx.font='600 36px Mont';ctx.textAlign='center';ctx.fillText('(invisible to your eyes)',0,0);}));
  inAt(t,A.pulse-.1,p=>scaled(650,1200,p,()=>bigText(0,0,'PULSE · PULSE · PULSE',72,C.gold,{stroke:C.navy})));
  note(650,1310,'Shown red here so you can see it',{size:26,col:'rgba(255,255,255,.7)'});
  headline(t,'INVISIBLE FLASHES',a+.05,{y:300,col:K.ir,fg:'#fff',size:104});}
function sBounce(t,a,b){bgDark();ctx.fillStyle='rgba(255,255,255,.15)';ctx.fillRect(538,460,4,940);
  sideTop(150,900,420);irPulses(200,700,500,560,t,{n:4});inAt(t,A.away-.2,p=>scaled(300,1280,p,()=>label(0,0,'FLIES AWAY',{size:46,col:'#fff',fg:C.navy})));
  inAt(t,A.close4-.3,p=>{sideTop(650,900,420);ear(930,720,130,-1);if(t>A.bounces-.4)irPulses(700,700,860,700,t,{n:3,back:1});});
  inAt(t,A.bounces-.1,p=>scaled(800,1280,p,()=>label(0,0,'BOUNCES BACK',{size:46,col:C.gold,fg:C.navy})));
  label(270,520,'NOTHING NEAR',{size:40,col:'rgba(255,255,255,.2)',fg:'#fff'});if(t>A.close4-.3)label(800,520,'EAR CLOSE',{size:40,col:'rgba(255,255,255,.2)',fg:'#fff'});
  headline(t,'ECHO OF LIGHT',a+.05,{y:300,col:C.gold,fg:C.navy,size:112});}
function sOff(t,a,b){bgStudio('#FEE2E2','#FCA5A5');const v=clamp(prog(t,a+.1,1.4));
  ctx.save();ctx.fillStyle='rgba(15,27,45,.12)';rr(140,520,200,720,20);ctx.fill();ctx.fillStyle=K.ir;const bh=lerp(80,620,v);rr(140,1240-bh,200,bh,20);ctx.fill();ctx.strokeStyle=C.navy;ctx.lineWidth=6;ctx.setLineDash([16,10]);ctx.beginPath();ctx.moveTo(110,760);ctx.lineTo(370,760);ctx.stroke();ctx.restore();
  ctx.fillStyle=C.navy;ctx.font='700 30px Mont';ctx.textAlign='center';ctx.fillText('LIGHT BACK',240,1290);ctx.fillText('"NEAR" LINE',240,730);
  const off=t>A.screen-.2;scaled(720,860,1,()=>callPhone(0,0,620,{dark:off?1:0,t}));
  inAt(t,A.screen-.1,p=>scaled(720,1260,p,()=>label(0,0,'SCREEN OFF',{size:50,col:C.navy,fg:'#fff'})));inAt(t,A.touch-.1,p=>scaled(720,1350,p,()=>label(0,0,'TOUCH OFF',{size:50,col:K.bad,fg:'#fff'})));
  headline(t,'CLOSE = LIGHTS OUT',a+.05,{y:300,col:C.navy,fg:'#fff',size:100});}
function sCm(t,a,b){bgStudio('#FEF3C7','#FCD34D');ruler(540,1000,900,clamp(prog(t,a+.3,1.2)));
  inAt(t,a+.1,p=>{sideTop(150,820,380);ear(930,820,120,-1);});
  inAt(t,A.few-.1,p=>scaled(540,1220,p,()=>bigText(0,0,'≈ 5 cm',150,C.red,{stroke:'#fff'})));
  note(540,1340,'Android docs: "far" is typically more than 5 cm, varies by sensor',{size:26});
  headline(t,'HOW NEAR IS NEAR?',a+.05,{y:300,col:'#92400E',fg:'#fff',size:100});}
function sTwist(t,a,b){studio(t,{zoom:1.05,dim:.15});photoHost(t,{x:790,y:780,sc:1.0,enter:a,poses:[[a,'point'],[A.skip-.3,'shrug']],exprs:[[a,'suspicious'],[A.skip,'surprised']]});
  inAt(t,a+.2,p=>scaled(270,800,p,()=>{callPhone(0,0,560,{t});}));
  inAt(t,A.skip-.1,p=>{ctx.save();ctx.strokeStyle=C.red;ctx.lineWidth=10;ctx.beginPath();ctx.arc(270+0.22*280,800-280+0.043*560,60,0,7);ctx.stroke();ctx.restore();cross(270+0.22*280,800-280+0.043*560,50,clamp(p));});
  inAt(t,A.skip,p=>label(270,1130,'NO SENSOR!',{size:50,col:K.bad,fg:'#fff',a:clamp(p)}));
  headline(t,'THE TWIST',a+.05,{y:280,col:C.red,fg:'#fff',size:110});}
function sUltra(t,a,b){bgDark();callPhone(300,880,620,{t});if(t>A.ultrasound-.2)soundArcs(300+0.0,880-310+20,t,K.ultra,1);
  inAt(t,A.ultrasound-.1,p=>scaled(760,620,p,()=>label(0,0,'ULTRASOUND',{size:52,col:K.ultra,fg:C.navy})));
  inAt(t,A.ultrasound+.4,p=>scaled(760,720,p,()=>{ctx.fillStyle='#fff';ctx.font='600 32px Mont';ctx.textAlign='center';ctx.fillText('too high for you to hear',0,0);}));
  inAt(t,A.motion-.1,p=>scaled(760,880,p,()=>label(0,0,'+ MOTION SENSORS',{size:46,col:C.gold,fg:C.navy})));
  inAt(t,A.ai-.1,p=>scaled(760,1040,p,()=>{chip(0,0,120,K.ai);ctx.fillStyle='#fff';ctx.font='800 44px Anton';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('AI',0,0);}));
  inAt(t,A.guess-.1,p=>scaled(540,1300,p,()=>label(0,0,'"IS IT AT YOUR EAR?"',{size:52,col:'#fff',fg:C.navy})));
  note(540,1390,'e.g. Elliptic Labs "AI Virtual Proximity Sensor" in some HONOR, vivo, Xiaomi phones',{size:24,col:'rgba(255,255,255,.8)'});
  headline(t,'NO SENSOR, JUST SOUND',a+.05,{y:300,col:K.ultra,fg:C.navy,size:90});}
function sTry(t,a,b){bgStudio('#DCFCE7','#86EFAC');const cv=eIO(clamp(prog(t,A.cover-.2,.6)));const off=t>A.die-.3;
  callPhone(540,900,780,{dark:off?1:0,t});ctx.save();ctx.fillStyle=K.skin;ctx.translate(lerp(980,620,cv),lerp(380,520,cv));ctx.rotate(-.5);rr(-60,-40,300,90,45);ctx.fill();rr(-40,40,280,80,40);ctx.fill();ctx.restore();
  inAt(t,A.watch-.1,p=>scaled(540,1360,p,()=>label(0,0,'WATCH IT GO DARK',{size:52,col:'#166534',fg:'#fff'})));
  headline(t,'TRY IT NOW',a+.05,{y:300,col:'#166534',fg:'#fff',size:116});}
function sPayoff(t,a,b){studio(t,{zoom:lerp(1.03,1.1,eIO(prog(t,a,b-a)))});photoHost(t,{x:760,y:760,sc:1.05,enter:a,poses:[[a,'explain'],[A.light-.4,'explainWide']],exprs:[[a,'happy'],[A.sound,'smirk']]});
  inAt(t,a+.2,p=>scaled(290,800,p,()=>{callPhone(0,0,480,{dark:1,t});}));if(t>A.light-.2)irPulses(290,560,290,430,t,{n:3});if(t>A.sound-.2)soundArcs(290,560,t);
  headline(t,'LIGHT OR SOUND\nDID IT',a+.05,{y:260,col:C.gold,fg:C.navy,size:100});dust(t,'rgba(255,220,140,.7)',40);}
