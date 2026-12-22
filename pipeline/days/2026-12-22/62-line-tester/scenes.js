// ---------- reel 62: the line tester runs current through YOU (loop, 1 megohm resistor, neon glow, no glow != safe) ----------
const aw=(w,li,last=0)=>{let r=null;for(const x of WORDS)if(x[3]===li&&norm(x[0])===norm(w)){r=x[1];if(!last)return r;}if(r!==null)return r;console.error('anchor missing',w,li);return LS(li);};
const G='#16A34A',NEON='#FF7A1A',SKIN='#A9714B';
function txt(s,x,y,size,col,font='Anton'){ctx.save();ctx.font=`${size}px ${font}`;ctx.fillStyle=col;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(s,x,y);ctx.restore();}
function path(P,w,col){ctx.save();ctx.strokeStyle=col;ctx.lineWidth=w;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();P.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();ctx.restore();}
function flow(P,t,n=14,sp=.35,col=C.gold,r=11){let L=[0];for(let i=1;i<P.length;i++)L.push(L[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const T=L[L.length-1];ctx.save();ctx.fillStyle=col;ctx.shadowColor=col;ctx.shadowBlur=22;for(let k=0;k<n;k++){const d=((t*sp+k/n)%1)*T;let i=1;while(L[i]<d)i++;const f=(d-L[i-1])/(L[i]-L[i-1]);ctx.beginPath();ctx.arc(lerp(P[i-1][0],P[i][0],f),lerp(P[i-1][1],P[i][1],f),r,0,7);ctx.fill();}ctx.restore();}
function bolt(x,y,s,col=C.gold,a=1){ctx.save();ctx.globalAlpha=a;ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle=col;ctx.beginPath();[[10,-60],[-34,8],[-4,8],[-14,60],[34,-14],[4,-14]].forEach(([a,b],i)=>i?ctx.lineTo(a,b):ctx.moveTo(a,b));ctx.closePath();ctx.fill();ctx.restore();}
// tester: tip points up at (0,-330), cap at (0,300)
function tester(x,y,s,glow,{rot=0,cracked=0}={}){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);ctx.fillStyle='#94A3B8';ctx.fillRect(-14,-300,28,260);ctx.beginPath();ctx.moveTo(-22,-330);ctx.lineTo(22,-330);ctx.lineTo(14,-290);ctx.lineTo(-14,-290);ctx.closePath();ctx.fill();ctx.fillStyle='#DC2626';ctx.fillRect(-17,-220,34,180);
  if(glow){ctx.shadowColor=NEON;ctx.shadowBlur=90*glow;}ctx.fillStyle=glow?`rgba(255,190,120,${.55+.4*glow})`:'rgba(203,213,225,.92)';rr(-52,-50,104,320,30);ctx.fill();ctx.shadowBlur=0;ctx.strokeStyle='#64748B';ctx.lineWidth=5;ctx.stroke();
  ctx.fillStyle='#B45309';rr(-18,-20,36,90,10);ctx.fill();['#7C2D12','#111','#16A34A'].forEach((c,i)=>{ctx.fillStyle=c;ctx.fillRect(-18,-4+i*24,36,10);});
  if(glow){ctx.shadowColor=NEON;ctx.shadowBlur=60*glow;}ctx.fillStyle=glow?NEON:'#E2E8F0';rr(-22,95,44,90,20);ctx.fill();ctx.shadowBlur=0;ctx.strokeStyle='#475569';ctx.lineWidth=4;ctx.stroke();
  ctx.strokeStyle='#94A3B8';ctx.lineWidth=6;ctx.beginPath();for(let i=0;i<=8;i++)ctx.lineTo(i%2?14:-14,192+i*9);ctx.stroke();ctx.fillStyle='#CBD5E1';rr(-36,266,72,34,8);ctx.fill();ctx.strokeStyle='#64748B';ctx.stroke();
  if(cracked){ctx.strokeStyle='#111';ctx.lineWidth=7;ctx.beginPath();[[-52,60],[-15,90],[-28,130],[20,150],[8,190],[52,215]].forEach(([a,b],i)=>i?ctx.lineTo(a,b):ctx.moveTo(a,b));ctx.stroke();}ctx.restore();}
function finger(x,y,s,rot=0){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);ctx.fillStyle=SKIN;rr(-38,0,76,240,38);ctx.fill();ctx.fillStyle='#E7B08A';rr(-22,12,44,46,18);ctx.fill();ctx.fillStyle='#64748B';rr(-60,200,120,200,20);ctx.fill();ctx.restore();}
function socket(x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle='#fff';ctx.shadowColor='rgba(0,0,0,.25)';ctx.shadowBlur=24;rr(-120,-120,240,240,24);ctx.fill();ctx.shadowBlur=0;ctx.strokeStyle='#CBD5E1';ctx.lineWidth=6;ctx.stroke();ctx.fillStyle='#1E293B';for(const [a,b,r] of [[0,-50,26],[-50,40,20],[50,40,20]]){ctx.beginPath();ctx.arc(a,b,r,0,7);ctx.fill();}ctx.restore();}
function man(x,y,s,col,lit=0){ctx.save();ctx.translate(x,y);ctx.scale(s,s);if(lit){ctx.shadowColor=C.gold;ctx.shadowBlur=50*lit;}ctx.fillStyle=SKIN;ctx.beginPath();ctx.arc(0,-420,54,0,7);ctx.fill();ctx.fillStyle='#1F1410';ctx.beginPath();ctx.arc(0,-434,56,Math.PI,0);ctx.fill();ctx.fillStyle=col;rr(-72,-355,144,190,34);ctx.fill();ctx.strokeStyle=col;ctx.lineWidth=36;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-54,-320);ctx.lineTo(-170,-330);ctx.moveTo(58,-320);ctx.lineTo(98,-190);ctx.stroke();ctx.fillStyle=SKIN;ctx.beginPath();ctx.arc(-190,-332,24,0,7);ctx.fill();ctx.fillStyle='#1E3A8A';ctx.fillRect(-60,-180,50,175);ctx.fillRect(10,-180,50,175);ctx.fillStyle='#111';rr(-74,-18,68,20,8);ctx.fill();rr(8,-18,68,20,8);ctx.fill();ctx.restore();}
function pole(x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle='#64748B';ctx.fillRect(-12,-420,24,420);ctx.fillRect(-90,-390,180,18);ctx.fillStyle='#334155';rr(-60,-300,120,130,14);ctx.fill();bolt(0,-235,.7);ctx.restore();}
function ground(y,lab=1){ctx.fillStyle='#92633D';ctx.fillRect(0,y,W,H-y);ctx.fillStyle='#65A30D';ctx.fillRect(0,y,W,16);}
function buildScenes(){A={};
  A.elec0=aw('electricity',0);A.body0=aw('body.',0);A.purpose0=aw('purpose.',0);
  A.tester1=aw('tester,',1);A.why1=aw('why',1);A.shock1=aw('shock?',1);
  A.loop2=aw('loop.',2);A.out2=aw('Out',2);A.back2=aw('back',2);
  A.one3=aw('one',3);A.missing3=aw('missing',3);A.you3=aw('you.',3);
  A.finger4=aw('finger',4);A.comp4=aw('completes',4);A.no4=aw('No',4);
  A.guard5=aw('bodyguard.',5);A.million5=aw('million',5);
  A.two6=aw('two',6);A.trickle6=aw('trickle,',6);A.feel6=aw('feel.',6);
  A.neon7=aw('neon',7);A.glow7=aw('glow',7);
  A.twist=aw('twist.',8);A.noglow8=aw('No',8);A.safe8=aw('safe.',8);
  A.sun9=aw('Bright',9);A.stool9=aw('dry',9);A.broken9=aw('broken',9);A.live9=aw('live',9);
  A.danger10=aw('danger.',10);A.maybe10=aw('maybe.',10);A.mains10=aw('mains,',10);A.elec10=aw('electrician.',10);
  buildFromLines([sHook,sBox,sLoop,sYou,sFinger,sGuard,sTrickle,sNeon,sTwist,sHide,sPayoff],[1,1,0,0,0,0,0,0,1,0,1]);}
function sHook(t,a,b){bgDark();const g=.7+.3*Math.sin(t*20);socket(270,600,1.05);tester(270,900,.8,g);finger(270,1140,.85);
  for(let k=0;k<5;k++){const p=(t*1.3+k/5)%1;bolt(270+(k%2?70:-70),640+p*620,.6,C.gold,1-p*.5);}
  photoHost(t,{x:800,y:830,sc:.82,poses:[[0,'shock'],[A.purpose0-.3,'point']],exprs:[[0,'surprised'],[A.purpose0-.2,'smirk']]});
  inAt(t,A.purpose0-.25,p=>scaled(300,1240,p,()=>label(0,0,'ON PURPOSE',{size:66,col:C.red,fg:'#fff'})));
  headline(t,'IT RUNS THROUGH YOU',.05,{y:280,size:92,col:C.gold,fg:C.navy});}
function sBox(t,a,b){bgStudio('#FEF3C7','#FDE68A');const p=pop(t,a+.15,.5);tester(290,lerp(1200,915,p),.95,0,{rot:.12});ctx.save();ctx.fillStyle=C.red;rr(80,1080,420,270,24);ctx.fill();ctx.fillStyle='#991B1B';ctx.fillRect(80,1080,420,40);ctx.fillStyle='#CBD5E1';rr(230,1230,120,50,14);ctx.fill();txt('TOOLS',290,1175,52,'#fff');ctx.restore();
  photoHost(t,{x:800,y:830,sc:.9,enter:a,poses:[[a,'explain'],[A.why1-.2,'shrug']],exprs:[[a,'happy'],[A.why1-.1,'suspicious']]});
  inAt(t,A.tester1-.2,q=>scaled(300,505,q,()=>label(0,0,'LINE TESTER',{size:62,col:C.navy,fg:C.gold})));
  inAt(t,A.shock1-.3,q=>{bolt(520,720,1.6*q,C.orange);scaled(520,860,q,()=>txt('?',0,0,130,C.red));});
  headline(t,'WHY NO SHOCK?',a+.05,{y:290,col:C.orange,fg:'#fff',size:112});}
const LOOP=[[200,720],[880,720],[880,1250],[200,1250],[200,720]];
function sLoop(t,a,b){bgStudio('#E0F2FE','#BAE6FD');ground(1250);const p=clamp(prog(t,A.out2-.2,.9));path([[200,720],[lerp(200,880,clamp(p*2)),720]].concat(p>.5?[[880,lerp(720,1250,p*2-1)]]:[]),16,C.red);const q=clamp(prog(t,A.back2-.2,.6));if(q>0)path([[880,1262],[lerp(880,200,q),1262]],16,'#334155');
  pole(200,1255,1.35);ctx.save();ctx.fillStyle='#FDE047';ctx.shadowColor='#FDE047';ctx.shadowBlur=q>=1?90:0;ctx.beginPath();ctx.arc(880,960,80,0,7);ctx.fill();ctx.restore();ctx.fillStyle='#475569';ctx.fillRect(850,1030,60,50);
  if(q>=1)flow(LOOP,t);inAt(t,A.loop2-.15,z=>scaled(540,900,z,()=>label(0,0,'A LOOP',{size:96,col:C.navy,fg:C.gold})));
  inAt(t,A.out2,z=>scaled(560,640,z,()=>label(0,0,'OUT',{size:54,col:C.red,fg:'#fff'})));inAt(t,A.back2,z=>scaled(540,1350,z,()=>label(0,0,'BACK THROUGH THE GROUND',{size:50,col:'#334155',fg:'#fff'})));
  headline(t,'ELECTRICITY NEEDS',a+.05,{y:300,col:C.blue,fg:'#fff',size:104});}
function sYou(t,a,b){bgStudio('#E0F2FE','#BAE6FD');ground(1300);pole(170,1305,1.5);path([[170,720],[318,720],[318,880]],14,C.red);const y=clamp(prog(t,A.missing3-.2,.4)),lit=clamp(prog(t,A.you3-.1,.3));
  if(y<1){ctx.save();ctx.globalAlpha=1-y;ctx.setLineDash([20,20]);path([[560,880],[790,900],[790,1300]],10,C.red);ctx.restore();ctx.save();ctx.globalAlpha=1-y;txt('?',790,1080,200,C.red);ctx.restore();}
  tester(480,880,.5,lit,{rot:-Math.PI/2});if(y>0){ctx.save();ctx.globalAlpha=y;man(790,1302,1.26,G,lit);ctx.restore();}
  if(lit>0)flow([[170,720],[318,720],[318,880],[560,882],[760,900],[790,1090],[760,1300],[170,1310],[170,720]],t,18,.4);
  inAt(t,A.one3-.1,p=>{if(t<A.missing3+.3)scaled(400,600,p,()=>label(0,0,'JUST ONE WIRE',{size:52,col:C.red,fg:'#fff'}));});
  inAt(t,A.you3-.15,p=>scaled(790,590,p,()=>label(0,0,'YOU',{size:110,col:C.gold,fg:C.navy})));
  headline(t,'THE MISSING HALF',a+.05,{y:300,col:C.navy,fg:'#fff',size:110});}
function sFinger(t,a,b){bgDark();const on=t>=A.comp4-.2&&t<A.no4-.1,g=on?1:0;const y=t<A.no4-.1?lerp(1250,1125,clamp(prog(t,A.finger4-.2,A.comp4-A.finger4))):lerp(1125,1300,clamp(prog(t,A.no4-.1,.25)));
  tester(540,840,1,g*(.85+.15*Math.sin(t*25)));finger(540,Math.min(y+10,1250),.9);
  if(on)inAt(t,A.comp4-.2,p=>scaled(840,760,p,()=>label(0,0,'GLOW',{size:80,col:NEON,fg:'#fff'})));
  inAt(t,A.no4-.1,p=>{scaled(230,760,p,()=>label(0,0,'NO FINGER',{size:54,col:'#475569',fg:'#fff'}));scaled(850,760,p,()=>label(0,0,'NO GLOW',{size:60,col:'#475569',fg:'#fff'}));});
  headline(t,'TOUCH THE CAP',a+.05,{y:290,col:NEON,fg:'#fff',size:118});}
function sGuard(t,a,b){bgStudio('#EDE9FE','#DDD6FE');ctx.save();ctx.fillStyle='rgba(255,255,255,.75)';rr(90,620,900,480,120);ctx.fill();ctx.strokeStyle='#64748B';ctx.lineWidth=10;ctx.stroke();ctx.restore();path([[0,860],[1080,860]],16,'#94A3B8');
  const z=pop(t,a+.1,.5);scaled(540,860,z,()=>{ctx.fillStyle='#D6A56B';rr(-240,-120,480,240,70);ctx.fill();[['#7C2D12',-170],['#111',130],['#16A34A',175]].forEach(([c,x])=>{ctx.fillStyle=c;ctx.fillRect(x,-118,26,236);});
    if(t>A.guard5-.2){const p=pop(t,A.guard5-.2);ctx.save();ctx.scale(p,p);ctx.fillStyle='#111';rr(-110,-62,96,58,16);ctx.fill();rr(14,-62,96,58,16);ctx.fill();ctx.fillRect(-30,-52,60,12);ctx.strokeStyle='#111';ctx.lineWidth=12;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-50,54);ctx.lineTo(50,54);ctx.stroke();ctx.restore();}});
  for(let k=0;k<4;k++){const p=(t*.9+k/4)%1;bolt(lerp(-40,280,p),860+Math.sin(p*20)*20,1.1,C.red,1-p);}
  inAt(t,A.guard5-.1,p=>scaled(540,540,p,()=>label(0,0,'RESISTOR',{size:74,col:C.navy,fg:C.gold})));
  counter(540,1240,0,1000000,t,A.million5-.5,.9,v=>Math.round(v).toLocaleString('en-US')+' Ω',120,'#6D28D9',{stroke:'#fff'});
  note(540,1365,'Typical value: about 0.5 to 1 million ohms',{size:28});
  headline(t,'THE BODYGUARD',a+.05,{y:300,col:'#6D28D9',fg:'#fff',size:118});}
function sTrickle(t,a,b){bgStudio('#E0F2FE','#BFDBFE');ctx.fillStyle=C.red;ctx.fillRect(0,700,420,300);ctx.beginPath();ctx.moveTo(420,700);ctx.lineTo(620,838);ctx.lineTo(620,862);ctx.lineTo(420,1000);ctx.fill();ctx.fillStyle='#D6A56B';ctx.globalAlpha=.9;rr(400,640,240,420,50);ctx.fill();ctx.globalAlpha=1;txt('1M Ω',520,850,76,C.navy);
  const p=clamp(prog(t,A.trickle6-.3,.6));ctx.fillStyle=C.gold;ctx.fillRect(640,842,lerp(0,440,p),16);for(let k=0;k<5;k++){const q=(t*1.2+k/5)%1;bolt(q*380,770+(k%3)*80,1.2,'#FDE047');}if(p>=1)for(let k=0;k<3;k++){const q=(t*.6+k/3)%1;ctx.fillStyle=C.orange;ctx.beginPath();ctx.arc(660+q*400,850,13,0,7);ctx.fill();}
  inAt(t,A.two6-.1,z=>scaled(210,580,z,()=>label(0,0,'230 VOLTS',{size:70,col:C.red,fg:'#fff'})));
  inAt(t,A.trickle6-.1,z=>scaled(840,700,z,()=>label(0,0,'≈ 0.2 mA',{size:64,col:G,fg:'#fff'})));
  inAt(t,A.feel6-.35,z=>scaled(540,1230,z,()=>label(0,0,"YOU CAN'T FEEL IT",{size:74,col:C.navy,fg:'#fff'})));
  note(540,1350,'Below 1 milliamp is generally not felt (OSHA)',{size:28});
  headline(t,'CHOKED TO A TRICKLE',a+.05,{y:300,col:C.blue,fg:'#fff',size:98});}
function sNeon(t,a,b){bgDark();const g=clamp(prog(t,A.neon7-.2,.6));ctx.save();ctx.translate(540,880);if(g){ctx.shadowColor=NEON;ctx.shadowBlur=140*g;}ctx.fillStyle=`rgba(255,122,26,${.12+.5*g})`;ctx.beginPath();ctx.ellipse(0,0,230,340,0,0,7);ctx.fill();ctx.shadowBlur=0;ctx.strokeStyle='rgba(226,232,240,.8)';ctx.lineWidth=10;ctx.stroke();ctx.fillStyle='#CBD5E1';ctx.fillRect(-90,-60,30,430);ctx.fillRect(60,-60,30,430);
  for(let i=0;i<34;i++){const x=(rand(i)-.5)*320+Math.sin(t*3+i)*14,y=(rand(i+50)-.5)*500+Math.cos(t*2.4+i)*14;if((x/215)**2+(y/320)**2>1)continue;const on=g>rand(i+9);ctx.fillStyle=on?(Math.sin(t*14+i*3)>-.4?'#FFD9A8':NEON):'#64748B';ctx.beginPath();ctx.arc(x,y,on?17:13,0,7);ctx.fill();}ctx.restore();
  inAt(t,A.neon7-.1,p=>scaled(200,620,p,()=>label(0,0,'NEON GAS',{size:58,col:C.navy,fg:NEON})));
  inAt(t,A.glow7-.1,p=>scaled(540,1340,p,()=>label(0,0,'ORANGE GLOW',{size:78,col:NEON,fg:'#fff'})));
  headline(t,'A TINY BULB',a+.05,{y:300,col:NEON,fg:'#fff',size:124});}
function sTwist(t,a,b){studio(t,{zoom:1.05,dim:.15});tester(260,905,.95,0,{rot:-.08});
  photoHost(t,{x:790,y:800,sc:1.0,enter:a,poses:[[a,'point'],[A.noglow8-.1,'explain']],exprs:[[a,'suspicious'],[A.noglow8,'serious']]});
  inAt(t,A.noglow8-.1,p=>scaled(280,505,p,()=>label(0,0,'NO GLOW',{size:76,col:'#475569',fg:'#fff'})));
  inAt(t,A.safe8-.3,p=>scaled(280,1240,p,()=>label(0,0,'NOT "SAFE"',{size:76,col:C.red,fg:'#fff'})));
  headline(t,'THE TWIST',a+.05,{y:280,col:C.red,fg:'#fff',size:120});}
function sHide(t,a,b){bgStudio('#FFEDD5','#FED7AA');const card=(y,s0,s,fn)=>inAt(t,s0,p=>scaled(540,y,p,()=>{ctx.fillStyle='#fff';ctx.shadowColor='rgba(0,0,0,.2)';ctx.shadowBlur=26;rr(-440,-135,880,270,34);ctx.fill();ctx.shadowBlur=0;txt(s,130,0,62,C.navy);ctx.save();ctx.translate(-300,0);fn();ctx.restore();}));
  card(590,A.sun9-.1,'BRIGHT SUNLIGHT',()=>{ctx.fillStyle=C.gold;ctx.beginPath();ctx.arc(0,0,56,0,7);ctx.fill();ctx.strokeStyle=C.gold;ctx.lineWidth=12;ctx.lineCap='round';for(let i=0;i<8;i++){const an=i*.785+t*.6;ctx.beginPath();ctx.moveTo(Math.cos(an)*72,Math.sin(an)*72);ctx.lineTo(Math.cos(an)*98,Math.sin(an)*98);ctx.stroke();}});
  card(890,A.stool9-.1,'DRY WOODEN STOOL',()=>{ctx.fillStyle='#92400E';rr(-90,-70,180,32,10);ctx.fill();path([[-60,-40],[-80,95]],16,'#92400E');path([[60,-40],[80,95]],16,'#92400E');path([[-70,40],[70,40]],12,'#B45309');});
  card(1190,A.broken9-.1,'BROKEN TESTER',()=>{tester(0,0,.36,0,{rot:Math.PI/2.6,cracked:1});});
  headline(t,'IT CAN HIDE A LIVE WIRE',a+.05,{y:300,col:C.red,fg:'#fff',size:86});}
function sPayoff(t,a,b){bgStudio('#DCFCE7','#BBF7D0');photoHost(t,{x:800,y:800,sc:1.0,enter:a,poses:[[a,'explain'],[A.mains10-.4,'point'],[A.elec10-.3,'explain']],exprs:[[a,'serious'],[A.elec10-.3,'happy']]});
  tester(280,590,.42,t<A.maybe10-.9?1:0,{rot:-Math.PI/2});
  [['GLOW = DANGER',A.danger10-.3,NEON],['NO GLOW = MAYBE',A.maybe10-.4,'#475569'],['1. MAINS OFF',A.mains10-.3,C.navy],['2. ELECTRICIAN',A.elec10-.2,G]].forEach(([s,s0,c],i)=>inAt(t,s0,p=>scaled(285,760+i*145,p,()=>label(0,0,s,{size:50,col:c,fg:'#fff'}))));
  headline(t,'REMEMBER THIS',a+.05,{y:280,col:C.navy,fg:'#fff',size:112});}
