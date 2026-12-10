// ---------- reel 27: the dit-dit-dit speaker buzz before your phone rang ----------
const K={buzz:'#F43F5E',g2:'#F97316',g4:'#22C55E',cyan:'#38BDF8'};
function speaker(x,y,s,t,buzz=0){ctx.save();ctx.translate(x,y);if(buzz){const j=Math.sin(t*90)*s*.02*buzz;ctx.translate(j,0);}ctx.shadowColor='rgba(0,0,0,.35)';ctx.shadowBlur=30;ctx.fillStyle='#1F2937';rr(-s*.5,-s*.8,s,s*1.6,s*.08);ctx.fill();ctx.shadowBlur=0;
  ctx.fillStyle='#111827';ctx.beginPath();ctx.arc(0,-s*.42,s*.2,0,7);ctx.fill();ctx.beginPath();ctx.arc(0,s*.3,s*.36,0,7);ctx.fill();ctx.fillStyle='#374151';ctx.beginPath();ctx.arc(0,s*.3,s*.36*(1+(buzz?.05*Math.sin(t*120):0))*.55,0,7);ctx.fill();ctx.fillStyle='#4B5563';ctx.beginPath();ctx.arc(0,-s*.42,s*.08,0,7);ctx.fill();ctx.restore();
  if(buzz){for(let i=0;i<3;i++){const q=((t*2.2+i/3)%1);ctx.strokeStyle=`rgba(244,63,94,${(1-q)*buzz})`;ctx.lineWidth=7;ctx.beginPath();ctx.arc(x+s*.55,y,s*.2+q*s*.5,-.6,.6);ctx.stroke();}}}
function pulses(x,y,w,h,t,{n=8,duty=.12,col=K.g2,smooth=0,move=1}={}){ctx.save();ctx.strokeStyle=col;ctx.lineWidth=8;ctx.lineJoin='round';ctx.beginPath();for(let i=0;i<=300;i++){const u=i/300;let v;const ph=(u*n+t*move)%1;
  if(smooth)v=.55+.12*Math.sin(u*60+t*8)*Math.sin(u*7);else v=ph<duty?1:0;const X=x+u*w,Y=y-v*h;i?ctx.lineTo(X,Y):ctx.moveTo(X,Y);}ctx.stroke();ctx.restore();}
function ghost(x,y,s){ctx.save();ctx.translate(x,y);ctx.fillStyle='rgba(255,255,255,.9)';ctx.beginPath();ctx.arc(0,-s*.2,s*.5,Math.PI,0);ctx.lineTo(s*.5,s*.5);for(let i=0;i<4;i++){ctx.lineTo(s*.5-(i+.5)*s*.25,s*.35);ctx.lineTo(s*.5-(i+1)*s*.25,s*.5);}ctx.closePath();ctx.fill();ctx.fillStyle=C.navy;ctx.beginPath();ctx.arc(-s*.18,-s*.2,s*.07,0,7);ctx.arc(s*.18,-s*.2,s*.07,0,7);ctx.fill();ctx.restore();}
function ear(x,y,s){ctx.save();ctx.translate(x,y);ctx.fillStyle='#F5C6A5';ctx.beginPath();ctx.ellipse(0,0,s*.55,s*.8,0,0,7);ctx.fill();ctx.strokeStyle='#C08457';ctx.lineWidth=s*.1;ctx.beginPath();ctx.arc(0,-s*.1,s*.3,Math.PI*1.1,Math.PI*.4);ctx.stroke();ctx.restore();}
function ditText(t,x,y,a,size=110){inAt(t,a,p=>scaled(x,y,p,()=>{const k=Math.floor(t*6)%3;['DIT','DIT','DIT'].forEach((d,i)=>bigText((i-1)*size*1.6,0,d,size*(i===k?1.12:1),i===k?C.gold:'#fff',{stroke:'#0B0D1E'}));}));}
function buildScenes(){A={};
  A.remember=at('remember');A.dit=at('dit');A.speakers=at('speakers');A.rang=at('rang');A.knew=at('knew');A.how=at('how');A.ghost=at('ghost');A.shouting=at('shouting');A.tower=at('tower');
  A.old=at('old');A.nonstop=at('nonstop');A.bursts=at('bursts');A.half=at('half');A.two=at('two');A.second=at('second');A.hear=at('hear');A.buzz=at('buzz');
  A.wires=at('wires');A.antenna=at('antenna');A.amplifier=at('amplifier');A.sound=at('sound',1);A.twist=at('twist');A.vanished=at('vanished');A.better=at('better');
  A.smoother=at('smoother');A.sharp=at('sharp');A.faded=at('faded');A.still=at('still');A.nearby=at('nearby');A.g2=at('2g',1);A.shouting2=at('shouting',1);A.times3=at('times',1);
  buildFromLines([sHook,sKnew,sShout,sBursts,s217,sEar,sAmp,sTwist,sSmooth,sStill,sPayoff],[1,0,0,0,0,0,0,1,0,0,1]);}
function sHook(t,a,b){studio(t,{zoom:lerp(1.12,1.03,eIO(prog(t,a,b-a)))});photoHost(t,{x:780,y:760,sc:1.05,poses:[[0,'point'],[A.rang-.5,'shrug']],exprs:[[0,'surprised'],[A.rang-.5,'smirk']]});
  inAt(t,.05,p=>scaled(270,900,p,()=>speaker(0,0,300,t,t>A.dit-.1&&t<A.speakers+.5?1:0)));inAt(t,A.speakers,p=>scaled(430,1170,p,()=>phone(0,0,180,{glow:.6})));
  if(t>A.dit-.1&&t<A.speakers+.4)ditText(t,540,470,A.dit-.1,70);
  headline(t,'REMEMBER THIS?',.05,{y:280,size:100,col:C.navy});dust(t);}
function sKnew(t,a,b){bgStudio('#FFE4E6','#FDA4AF');ctx.fillStyle=C.navy;ctx.fillRect(140,1050,800,8);
  inAt(t,a+.1,p=>scaled(300,800,p,()=>speaker(0,0,240,t,1)));inAt(t,a+.2,p=>label(300,1120,'1. BUZZ',{size:50,col:K.buzz,fg:'#fff',a:clamp(p)}));
  inAt(t,A.knew,p=>scaled(780,820,p,()=>phone(0,0,360,{glow:.5})));inAt(t,A.knew+.2,p=>label(780,1120,'2. RING',{size:50,col:C.navy,a:clamp(p)}));
  inAt(t,A.how-.2,p=>scaled(540,1300,p,()=>bigText(0,0,'HOW?',120,C.gold,{stroke:'#0B0D1E'})));headline(t,'SPEAKERS KNEW FIRST',a+.05,{y:300,col:K.buzz,fg:'#fff',size:92});}
function sShout(t,a,b){bgDark();inAt(t,a+.05,p=>scaled(300,820,p,()=>{ghost(0,0,220);cross(0,0,130,clamp(prog(t,A.ghost,.4)));}));
  inAt(t,A.shouting-.3,p=>scaled(330,1200,p,()=>phone(0,0,300,{glow:.6})));if(t>A.shouting){waves(500,1150,40,t,'rgba(249,115,22,',4);}
  inAt(t,A.tower-.4,p=>{ctx.globalAlpha=clamp(p);tower(820,1320,380,K.cyan);ctx.globalAlpha=1;});
  headline(t,t<A.shouting-.3?'A GHOST?':'YOUR PHONE,\nSHOUTING',t<A.shouting-.3?a+.05:A.shouting-.3,{y:280,col:K.g2,fg:'#fff',size:100});}
function sBursts(t,a,b){bgDark();inAt(t,a+.05,p=>label(540,560,'OLD 2G PHONE',{size:52,col:K.g2,fg:'#fff',a:clamp(p)}));
  inAt(t,A.bursts-.3,p=>{ctx.globalAlpha=clamp(p);pulses(120,1050,840,260,t,{n:7,duty:.12,move:.5});ctx.globalAlpha=1;});
  inAt(t,A.bursts,p=>label(540,1150,'ON . . . OFF . . . ON',{size:50,col:'#fff',fg:C.navy,a:clamp(p)}));
  inAt(t,A.half-.2,p=>scaled(540,1320,p,()=>label(0,0,'EACH ≈ 0.5 MS',{size:64,col:C.gold,fg:C.navy})));headline(t,'SHORT BURSTS',a+.05,{y:300,col:K.g2,fg:'#fff',size:110});}
function s217(t,a,b){bgStudio('#FFEDD5','#FDBA74');counter(540,950,0,217,t,a+.1,1.3,v=>Math.round(v),300,K.buzz,{stroke:'#0B0D1E'});
  inAt(t,A.second-.3,p=>label(540,1180,'BURSTS EVERY SECOND',{size:58,col:C.navy,a:clamp(p)}));headline(t,'HOW MANY?',a+.05,{y:300,col:C.navy,size:110});}
function sEar(t,a,b){bgDark();inAt(t,a+.05,p=>scaled(250,820,p,()=>ear(0,0,200)));
  ctx.fillStyle='#334155';rr(160,1180,760,40,20);ctx.fill();const g=ctx.createLinearGradient(160,0,920,0);g.addColorStop(0,'#38BDF8');g.addColorStop(1,'#A78BFA');ctx.fillStyle=g;rr(160,1180,760*clamp(prog(t,a+.2,.8)),40,20);ctx.fill();
  note(200,1270,'20 Hz',{size:30,col:'#fff'});note(880,1270,'20,000 Hz',{size:30,col:'#fff'});
  inAt(t,A.hear-.2,p=>{const x=160+760*.12;ctx.fillStyle=K.buzz;ctx.beginPath();ctx.moveTo(x,1170);ctx.lineTo(x-24,1120);ctx.lineTo(x+24,1120);ctx.fill();label(x+90,1060,'217 Hz',{size:50,col:K.buzz,fg:'#fff',a:clamp(p)});});
  if(t>A.hear)waveLine(t);inAt(t,A.buzz-.2,p=>label(540,1380,'A LOW BUZZ',{size:60,col:C.gold,fg:C.navy,a:clamp(p)}));
  note(540,520,'Human hearing ≈ 20 Hz to 20 kHz',{size:28,col:'rgba(255,255,255,.75)'});headline(t,'YOU CAN HEAR IT',a+.05,{y:300,col:K.cyan,fg:C.navy,size:104});}
function waveLine(t){ctx.save();ctx.strokeStyle=K.buzz;ctx.lineWidth=7;ctx.beginPath();for(let i=0;i<=200;i++){const u=i/200,X=430+u*480,Y=820-Math.sin(u*14-t*10)*70;i?ctx.lineTo(X,Y):ctx.moveTo(X,Y);}ctx.stroke();ctx.restore();}
function sAmp(t,a,b){bgStudio('#E0F2FE','#7DD3FC');inAt(t,a+.05,p=>scaled(170,760,p,()=>phone(0,0,240,{glow:.5})));if(t>a+.2)waves(270,760,30,t,'rgba(244,63,94,',3);
  ctx.strokeStyle='#0F172A';ctx.lineWidth=10;ctx.beginPath();ctx.moveTo(380,900);ctx.bezierCurveTo(480,700,560,1100,640,900);ctx.stroke();inAt(t,A.antenna-.3,p=>label(500,1060,'WIRE = ANTENNA',{size:40,col:C.navy,a:clamp(p)}));
  inAt(t,A.amplifier-.3,p=>scaled(720,900,p,()=>{ctx.fillStyle='#334155';rr(-80,-70,160,140,16);ctx.fill();ctx.font='40px Anton';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('AMP',0,0);}));
  inAt(t,A.amplifier+.2,p=>scaled(900,900,p,()=>speaker(0,0,180,t,t>A.sound?1:0)));
  if(t>A.sound)ditText(t,540,1320,A.sound,80);headline(t,'RADIO ➜ SOUND',a+.05,{y:300,col:'#0369A1',fg:'#fff',size:110});}
function sTwist(t,a,b){studio(t,{zoom:1.05,dim:.1});photoHost(t,{x:760,y:770,sc:1.02,enter:a,poses:[[a,'point'],[A.better-.6,'shrug']],exprs:[[a,'suspicious'],[A.vanished,'surprised'],[A.better-.4,'smirk']]});
  inAt(t,A.vanished-.2,p=>scaled(240,880,p,()=>{ctx.globalAlpha=lerp(1,.35,clamp(prog(t,A.vanished,1)));speaker(0,0,220,t,0);ctx.globalAlpha=1;}));
  inAt(t,A.better-.3,p=>label(260,1160,'SAME SPEAKERS',{size:48,col:C.navy,fg:'#fff',a:clamp(p)}));
  headline(t,t<A.vanished-.3?'THE TWIST':'THE BUZZ\nVANISHED',t<A.vanished-.3?a+.05:A.vanished-.3,{y:280,col:C.red,size:104});}
function sSmooth(t,a,b){bgDark();label(540,600,'2G: SHARP BURSTS',{size:48,col:K.g2,fg:'#fff'});pulses(120,900,840,220,t,{n:7,duty:.12,move:.5});
  inAt(t,a+.3,p=>{ctx.globalAlpha=clamp(p);label(540,1030,'4G / 5G: SMOOTHER',{size:48,col:K.g4,fg:C.navy});pulses(120,1340,840,220,t,{smooth:1,col:K.g4});ctx.globalAlpha=1;});
  inAt(t,A.faded-.2,p=>{ctx.globalAlpha=clamp(p);ctx.fillStyle='rgba(15,23,42,.6)';ctx.fillRect(120,650,840,260);ctx.globalAlpha=1;cross(540,780,70,clamp(p));});
  headline(t,'WHY IT FADED',a+.05,{y:300,col:K.g4,fg:C.navy,size:110});}
function sStill(t,a,b){bgStudio('#FEF9C3','#FDE047');inAt(t,a+.05,p=>scaled(300,880,p,()=>speaker(0,0,260,t,1)));
  inAt(t,A.nearby-.3,p=>scaled(760,880,p,()=>{phone(0,0,360,{});label(0,-40,'2G',{size:90,col:K.g2,fg:'#fff'});}));
  inAt(t,A.nearby,p=>label(540,1290,'OLD 2G PHONE NEARBY',{size:54,col:C.navy,fg:'#fff',a:clamp(p)}));headline(t,'STILL BUZZING?',a+.05,{y:300,col:K.buzz,fg:'#fff',size:110});}
function sPayoff(t,a,b){studio(t,{zoom:lerp(1.03,1.1,eIO(prog(t,a,b-a)))});photoHost(t,{x:540,y:740,sc:1.1,enter:a,poses:[[a,'explain'],[A.shouting2-.3,'explainWide']],exprs:[[a,'happy'],[A.shouting2-.3,'excited']]});
  if(t<A.shouting2-.4)headline(t,'DIT DIT DIT =\nYOUR PHONE',a+.05,{y:270,size:92,col:C.navy});else headline(t,'217 TIMES\nA SECOND',A.shouting2-.4,{y:270,col:C.gold,fg:C.navy,size:104});dust(t,'rgba(255,220,140,.7)',40);}
