// ---------- reel 38: why an induction stove heats a steel pan but not Mummy's aluminium kadhai ----------
const K={glass:'#111827',rim:'#374151',copper:'#D97706',copperL:'#FBBF24',steel:'#9CA3AF',steelD:'#4B5563',alu:'#D1D5DB',hot:'#F97316',field:'#38BDF8',field2:'#A78BFA',ok:'#22C55E',bad:'#EF4444'};
const aw=(w,li,last=0)=>{let r=null;for(const x of WORDS)if(x[3]===li&&norm(x[0])===norm(w)){r=x[1];if(!last)return r;}if(r!==null)return r;console.error('anchor missing',w,li);return LS(li);};
function stove(x,y,w,{glow=0,on=1}={}){ctx.save();ctx.translate(x,y);ctx.fillStyle=K.rim;rr(-w/2-10,-20,w+20,w*.16+30,22);ctx.fill();ctx.fillStyle=K.glass;rr(-w/2,-14,w,w*.16,18);ctx.fill();
  ctx.strokeStyle=on?'rgba(248,113,113,.55)':'rgba(255,255,255,.2)';ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(0,w*.06,w*.3,w*.05,0,0,7);ctx.stroke();
  if(glow){ctx.fillStyle=`rgba(249,115,22,${.35*glow})`;ctx.beginPath();ctx.ellipse(0,w*.03,w*.28,w*.04,0,0,7);ctx.fill();}
  ctx.fillStyle=on?K.ok:'#6B7280';ctx.beginPath();ctx.arc(w*.4,w*.11,8,0,7);ctx.fill();ctx.restore();}
function pan(x,y,w,{col=K.steel,heat=0,handle=1,boil=0,t=0}={}){ctx.save();ctx.translate(x,y);
  if(handle){ctx.fillStyle='#1F2937';rr(w*.45,-w*.2,w*.45,w*.08,w*.04);ctx.fill();}
  ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(-w*.5,-w*.32);ctx.lineTo(w*.5,-w*.32);ctx.lineTo(w*.44,0);ctx.lineTo(-w*.44,0);ctx.closePath();ctx.fill();
  if(heat>0){const g=ctx.createLinearGradient(0,0,0,-w*.12);g.addColorStop(0,`rgba(249,115,22,${heat})`);g.addColorStop(1,'rgba(249,115,22,0)');ctx.fillStyle=g;ctx.fillRect(-w*.46,-w*.12,w*.92,w*.12);}
  ctx.fillStyle=shade(col,-30);ctx.fillRect(-w*.44,-6,w*.88,6);
  if(boil>0){ctx.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<9;i++){const ph=(t*1.5+rand(i))%1;ctx.globalAlpha=boil*(1-ph);ctx.beginPath();ctx.arc(-w*.35+rand(i+9)*w*.7,-w*.32-ph*w*.45,6+rand(i+3)*10,0,7);ctx.fill();}ctx.globalAlpha=1;}
  ctx.restore();}
function kadhai(x,y,w,{heat=0}={}){ctx.save();ctx.translate(x,y);ctx.fillStyle='#B6BCC6';ctx.strokeStyle='#6B7280';ctx.lineWidth=w*.02;ctx.beginPath();ctx.moveTo(-w*.5,-w*.22);ctx.quadraticCurveTo(0,w*.3,w*.5,-w*.22);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle='#9CA3AF';ctx.beginPath();ctx.ellipse(0,-w*.22,w*.5,w*.05,0,0,7);ctx.fill();ctx.strokeStyle='#6B7280';ctx.lineWidth=w*.04;[-1,1].forEach(s=>{ctx.beginPath();ctx.arc(s*w*.55,-w*.22,w*.07,0,7);ctx.stroke();});ctx.restore();}
function coil(x,y,r,t,{cur=0}={}){ctx.save();ctx.translate(x,y);ctx.scale(1,.32);ctx.lineWidth=r*.07;for(let i=0;i<7;i++){ctx.strokeStyle=i%2?K.copper:K.copperL;ctx.beginPath();ctx.arc(0,0,r*(.25+i*.11),0,7);ctx.stroke();}
  if(cur){const dir=Math.sin(t*12)>0?1:-1;ctx.fillStyle='#fff';for(let i=0;i<8;i++){const ang=i/8*Math.PI*2+t*3*dir;ctx.beginPath();ctx.arc(Math.cos(ang)*r*.8,Math.sin(ang)*r*.8,r*.05,0,7);ctx.fill();}}ctx.restore();}
function fieldLines(x,y,h,t,p=1){ctx.save();const flip=Math.sin(t*10)>0;ctx.strokeStyle=flip?K.field:K.field2;ctx.lineWidth=6;ctx.globalAlpha=.8*p;
  for(let i=1;i<=4;i++){const w=60+i*55;ctx.beginPath();ctx.ellipse(x,y-h*p*.5,w*.5,h*p*.5+i*10,0,0,7);ctx.stroke();}ctx.restore();}
function magnet(x,y,s,rot=0){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.lineWidth=s*.28;ctx.strokeStyle=K.bad;ctx.beginPath();ctx.arc(0,0,s*.5,Math.PI,0);ctx.stroke();
  ctx.fillStyle='#E5E7EB';ctx.fillRect(-s*.64,0,s*.28,s*.25);ctx.fillRect(s*.36,0,s*.28,s*.25);ctx.fillStyle=K.bad;ctx.fillRect(-s*.64,-2,s*.28,4);ctx.fillRect(s*.36,-2,s*.28,4);ctx.restore();}
function buildScenes(){A={};
  A.full=aw('full',0);A.steel=aw('steel',0);A.boils=aw('boils',0);A.aluminium=aw('aluminium',0);A.beep=aw('beep',0);A.nothing=aw('nothing',0);
  A.never=aw('never',1);A.itself=aw('itself',1,1);A.glass2=aw('glass',2);A.coil=aw('coil',2);A.copper=aw('copper',2);
  A.rushes=aw('rushes',3);A.back=aw('back',3);A.tens=aw('tens',3);A.second=aw('second',3);
  A.magnetic=aw('magnetic',4);A.flips=aw('flips',4);A.reaches=aw('reaches',4);
  A.iron=aw('iron',5);A.swirling=aw('swirling',5);A.resists=aw('resists',5);A.heat5=aw('heat',5);
  A.twist=aw('twist',6);A.barely=aw('barely',6);A.hot=aw('hot',6,1);
  A.alu8=aw('aluminium',7);A.copper8=aw('copper',7);A.cant=aw("can't",7);A.beeps=aw('beeps',7);
  A.test=aw('test',8);A.magnet=aw('magnet',8);A.sticks=aw('sticks',8);A.work=aw("it'll",8);
  A.fire=aw('fire',9);A.pan=aw('pan',9);
  buildFromLines([sHook,sItself,sCoil,sAC,sField,sEddy,sTwist,sAlu,sMagnet,sPayoff],[1,0,0,0,0,0,1,0,0,1]);}
function sHook(t,a,b){studio(t,{zoom:lerp(1.12,1.03,eIO(prog(t,a,b-a))),dim:.15});
  photoHost(t,{x:810,y:800,sc:.98,poses:[[0,'point'],[A.aluminium-.3,'shrug']],exprs:[[0,'excited'],[A.aluminium,'suspicious'],[A.nothing,'surprised']]});
  const alu=t>A.aluminium-.2;stove(300,1150,460,{on:1});
  if(!alu)pan(300,1140,300,{boil:clamp(prog(t,A.boils-.4,.6)),t});else{kadhai(300,1140,300);}
  inAt(t,A.beep-.1,p=>scaled(300,820,p,()=>label(0,0,'BEEP!',{size:70,col:K.bad,fg:'#fff'})));
  inAt(t,A.nothing-.1,p=>cross(300,1020,60,clamp(p)));
  headline(t,alu?'SAME STOVE. NOTHING.':'FULL POWER',.05,{y:280,size:alu?92:110,col:C.navy});dust(t);}
function sItself(t,a,b){bgDark();stove(540,1150,700,{on:1});const h=clamp(prog(t,A.itself-.4,1));pan(540,1135,460,{heat:h,boil:h,t});
  if(h>0){ctx.save();ctx.globalAlpha=h;ctx.shadowColor=K.hot;ctx.shadowBlur=60;ctx.strokeStyle=K.hot;ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(540-200,1132);ctx.lineTo(540+200,1132);ctx.stroke();ctx.restore();}
  inAt(t,A.never-.1,p=>scaled(540,640,p,()=>label(0,0,'STOVE: NO FLAME, NO RED COIL',{size:46,col:'#fff',fg:C.navy})));
  inAt(t,A.itself-.2,p=>scaled(540,1340,p,()=>label(0,0,'THE PAN HEATS ITSELF',{size:56,col:K.hot,fg:'#fff'})));
  headline(t,'THE STOVE NEVER HEATS',a+.05,{y:300,col:K.hot,fg:'#fff',size:92});}
function sCoil(t,a,b){bgStudio('#FEF3C7','#FCD34D');const op=eIO(clamp(prog(t,A.glass2-.2,1)));
  coil(540,1000,380,t);ctx.save();ctx.globalAlpha=lerp(1,.25,op);ctx.fillStyle=K.glass;rr(540-420,lerp(980,780,op)-40,840,90,24);ctx.fill();ctx.restore();
  ctx.fillStyle=C.navy;ctx.font='700 30px Mont';ctx.textAlign='center';ctx.fillText('GLASS TOP',540,lerp(980,780,op)-60);
  inAt(t,A.coil-.1,p=>scaled(540,1260,p,()=>label(0,0,'COPPER COIL',{size:62,col:K.copper,fg:'#fff'})));
  headline(t,'UNDER THE GLASS',a+.05,{y:300,col:'#92400E',fg:'#fff',size:108});}
function sAC(t,a,b){bgDark();coil(540,900,380,t,{cur:t>A.rushes-.2});
  const dir=Math.sin(t*12)>0;inAt(t,A.back-.1,p=>scaled(540,640,p,()=>label(0,0,dir?'→ BACK':'FORTH ←',{size:56,col:C.gold,fg:C.navy})));
  inAt(t,A.tens-.1,p=>scaled(540,1180,p,()=>bigText(0,0,'TENS OF THOUSANDS',72,C.gold,{stroke:C.navy})));
  inAt(t,A.second-.2,p=>scaled(540,1290,p,()=>bigText(0,0,'OF FLIPS EVERY SECOND',52,'#fff',{stroke:C.navy})));
  note(540,1380,'Typically about 25,000 to 50,000 times a second',{size:26,col:'rgba(255,255,255,.75)'});
  headline(t,'ELECTRICITY RUSHES',a+.05,{y:300,col:C.gold,fg:C.navy,size:100});}
function sField(t,a,b){bgDark();coil(540,1150,380,t,{cur:1});ctx.save();ctx.globalAlpha=.6;ctx.fillStyle='#334155';rr(120,1000,840,60,16);ctx.fill();ctx.restore();
  ctx.fillStyle='#fff';ctx.font='700 28px Mont';ctx.textAlign='center';ctx.fillText('GLASS',540,1040);
  inAt(t,A.magnetic-.2,p=>fieldLines(540,1030,clamp(p)*480,t,clamp(p)));
  inAt(t,A.magnetic,p=>scaled(540,560,p,()=>label(0,0,'MAGNETIC FIELD',{size:58,col:K.field,fg:C.navy})));
  inAt(t,A.flips-.1,p=>scaled(860,700,p,()=>label(0,0,'FLIP! FLIP!',{size:40,col:K.field2,fg:'#fff'})));
  inAt(t,A.reaches-.1,p=>scaled(250,700,p,()=>label(0,0,'UP THROUGH GLASS',{size:36,col:'#fff',fg:C.navy})));
  headline(t,'AN INVISIBLE FIELD',a+.05,{y:300,col:K.field,fg:C.navy,size:100});}
function sEddy(t,a,b){bgDark();const hh=clamp(prog(t,A.heat5-.5,1));ctx.save();ctx.fillStyle=hh>0?`rgb(${lerp(110,249,hh)|0},${lerp(115,115,hh)|0},${lerp(128,22,hh)|0})`:'#6B7280';ctx.shadowColor=K.hot;ctx.shadowBlur=80*hh;rr(140,820,800,180,30);ctx.fill();ctx.restore();
  ctx.fillStyle='#fff';ctx.font='700 30px Mont';ctx.textAlign='center';ctx.fillText('STEEL PAN BOTTOM (seen from below)',540,790);
  if(t>A.swirling-.3){ctx.save();ctx.strokeStyle='#FDE047';ctx.lineWidth=6;for(let i=0;i<4;i++){const cx=250+i*190,s0=t*8+i;ctx.beginPath();ctx.arc(cx,910,55,s0,s0+4.8);ctx.stroke();ctx.beginPath();ctx.arc(cx,910,28,-s0,-s0+4.5);ctx.stroke();}ctx.restore();}
  inAt(t,A.swirling-.1,p=>scaled(540,1120,p,()=>label(0,0,'SWIRLING CURRENTS',{size:54,col:'#FDE047',fg:C.navy})));
  inAt(t,A.resists-.1,p=>scaled(540,1230,p,()=>label(0,0,'METAL RESISTS',{size:46,col:'#fff',fg:C.navy})));
  inAt(t,A.heat5-.1,p=>scaled(540,1350,p,()=>bigText(0,0,'= HEAT',96,K.hot,{stroke:'#fff'})));
  headline(t,'INSIDE THE PAN',a+.05,{y:300,col:K.hot,fg:'#fff',size:110});}
function sTwist(t,a,b){studio(t,{zoom:1.05,dim:.15});photoHost(t,{x:810,y:780,sc:1.0,enter:a,poses:[[a,'point'],[A.barely-.3,'explain']],exprs:[[a,'suspicious'],[A.barely,'surprised']]});
  stove(300,1100,440,{on:1});pan(300,1090,280,{heat:1});
  inAt(t,A.barely-.1,p=>scaled(300,1230,p,()=>label(0,0,'GLASS: BARELY WARM',{size:38,col:K.field,fg:C.navy})));
  inAt(t,A.hot-.1,p=>scaled(300,820,p,()=>label(0,0,'HEAT COMES FROM THE PAN',{size:34,col:K.hot,fg:'#fff'})));
  note(300,1310,'Still: never touch it right after cooking',{size:24,col:'rgba(255,255,255,.85)'});
  headline(t,'THE TWIST',a+.05,{y:280,col:C.red,fg:'#fff',size:110});}
function sAlu(t,a,b){bgStudio('#E0E7FF','#A5B4FC');stove(540,1180,640,{on:1});kadhai(540,1160,420);
  fieldLines(540,1170,300,t,.6);
  inAt(t,A.alu8-.1,p=>scaled(300,560,p,()=>label(0,0,'ALUMINIUM',{size:48,col:C.navy,fg:'#fff'})));
  inAt(t,A.copper8-.1,p=>scaled(780,560,p,()=>label(0,0,'COPPER',{size:48,col:K.copper,fg:'#fff'})));
  inAt(t,A.cant-.1,p=>scaled(540,720,p,()=>label(0,0,'NOT ENOUGH HEAT',{size:46,col:K.bad,fg:'#fff'})));
  inAt(t,A.beeps-.1,p=>scaled(540,1340,p,()=>bigText(0,0,'BEEP BEEP',100,K.bad,{stroke:'#fff'})));
  headline(t,'WHY THE KADHAI FAILS',a+.05,{y:300,col:C.navy,fg:'#fff',size:96});}
function sMagnet(t,a,b){bgStudio('#DCFCE7','#86EFAC');pan(300,1000,320,{handle:0});kadhai(780,1000,300);
  const d=eIO(clamp(prog(t,A.magnet-.2,.6)));magnet(300,lerp(700,1020,d),100,Math.PI);
  const fall=clamp(prog(t,A.sticks,.8));magnet(780,lerp(700,1020,d)+fall*fall*300,100,Math.PI+fall*.6);
  inAt(t,A.sticks-.1,p=>{tick(300,1250,55,clamp(p));});inAt(t,A.sticks+.2,p=>{cross(780,1250,50,clamp(p));});
  inAt(t,A.work-.1,p=>scaled(300,1360,p,()=>label(0,0,'STICKS = WORKS',{size:40,col:'#166534',fg:'#fff'})));
  inAt(t,A.work,p=>scaled(780,1360,p,()=>label(0,0,'SLIPS = NO',{size:40,col:K.bad,fg:'#fff'})));
  headline(t,'THE MAGNET TEST',a+.05,{y:300,col:'#166534',fg:'#fff',size:108});}
function sPayoff(t,a,b){studio(t,{zoom:lerp(1.03,1.1,eIO(prog(t,a,b-a)))});photoHost(t,{x:800,y:760,sc:1.05,enter:a,poses:[[a,'explain'],[A.pan-.4,'point']],exprs:[[a,'happy'],[A.pan,'smirk']]});
  stove(300,1080,420,{on:1});pan(300,1070,270,{heat:1,boil:1,t});
  inAt(t,A.pan-.1,p=>scaled(300,1220,p,()=>label(0,0,'THE PAN IS THE FIRE',{size:40,col:K.hot,fg:'#fff'})));
  headline(t,'NOT THE STOVE',a+.05,{y:280,col:C.gold,fg:C.navy,size:110});dust(t,'rgba(255,220,140,.7)',40);}
