// ---------- reel 47: what airport X-ray colours mean (dual energy, orange/green/blue/black, explosives twist) ----------
const K={org:'#F97316',grn:'#22C55E',blu:'#3B82F6',blk:'#0B0B0B',scr:'#0B1220',belt:'#334155',ray:'rgba(167,243,208,',bad:'#EF4444'};
const aw=(w,li,last=0)=>{let r=null;for(const x of WORDS)if(x[3]===li&&norm(x[0])===norm(w)){r=x[1];if(!last)return r;}if(r!==null)return r;console.error('anchor missing',w,li);return LS(li);};
function monitor(x,y,w,h){ctx.save();ctx.fillStyle='#1E293B';rr(x-w/2-20,y-h/2-20,w+40,h+40,24);ctx.fill();ctx.fillStyle=K.scr;rr(x-w/2,y-h/2,w,h,12);ctx.fill();ctx.fillStyle='#1E293B';ctx.fillRect(x-30,y+h/2+20,60,60);rr(x-120,y+h/2+70,240,26,10);ctx.fill();ctx.restore();}
function suitcase(x,y,w,h,col){ctx.save();ctx.fillStyle=col;ctx.globalAlpha=.9;rr(x-w/2,y-h/2,w,h,24);ctx.fill();ctx.globalAlpha=1;ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=6;rr(x-w/2,y-h/2,w,h,24);ctx.stroke();ctx.strokeStyle=col;ctx.lineWidth=14;ctx.beginPath();ctx.moveTo(x-w*.15,y-h/2);ctx.lineTo(x-w*.15,y-h/2-40);ctx.lineTo(x+w*.15,y-h/2-40);ctx.lineTo(x+w*.15,y-h/2);ctx.stroke();ctx.restore();}
function shirt(x,y,s,col){ctx.save();ctx.translate(x,y);ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(-s*.3,-s*.4);ctx.lineTo(-s*.55,-s*.2);ctx.lineTo(-s*.4,0);ctx.lineTo(-s*.3,-s*.1);ctx.lineTo(-s*.3,s*.45);ctx.lineTo(s*.3,s*.45);ctx.lineTo(s*.3,-s*.1);ctx.lineTo(s*.4,0);ctx.lineTo(s*.55,-s*.2);ctx.lineTo(s*.3,-s*.4);ctx.lineTo(s*.12,-s*.4);ctx.quadraticCurveTo(0,-s*.25,-s*.12,-s*.4);ctx.closePath();ctx.fill();ctx.restore();}
function laddoo(x,y,r,col){ctx.save();ctx.fillStyle=col;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.fillStyle='rgba(255,255,255,.25)';for(let i=0;i<8;i++){ctx.beginPath();ctx.arc(x+Math.cos(i*2.3)*r*.55,y+Math.sin(i*1.7)*r*.55,r*.1,0,7);ctx.fill();}ctx.restore();}
function key(x,y,s,col){ctx.save();ctx.translate(x,y);ctx.strokeStyle=col;ctx.fillStyle=col;ctx.lineWidth=s*.12;ctx.beginPath();ctx.arc(-s*.3,0,s*.2,0,7);ctx.stroke();ctx.fillRect(-s*.1,-s*.06,s*.6,s*.12);ctx.fillRect(s*.3,0,s*.08,s*.2);ctx.fillRect(s*.42,0,s*.08,s*.15);ctx.restore();}
function coin(x,y,r,col){ctx.save();ctx.fillStyle=col;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.strokeStyle='rgba(255,255,255,.4)';ctx.lineWidth=4;ctx.beginPath();ctx.arc(x,y,r*.75,0,7);ctx.stroke();ctx.restore();}
function wrench(x,y,s,col,rot=0){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.fillStyle=col;rr(-s*.5,-s*.07,s*.8,s*.14,s*.05);ctx.fill();ctx.beginPath();ctx.arc(s*.38,0,s*.17,0,7);ctx.fill();ctx.fillStyle=K.scr;ctx.fillRect(s*.38,-s*.06,s*.2,s*.12);ctx.restore();}
function bottle(x,y,s,col){ctx.save();ctx.fillStyle=col;rr(x-s*.18,y-s*.2,s*.36,s*.7,s*.08);ctx.fill();rr(x-s*.08,y-s*.42,s*.16,s*.24,s*.04);ctx.fill();ctx.restore();}
function machine(t,x,y,on){ctx.save();ctx.fillStyle='#CBD5E1';rr(x-300,y-230,600,330,40);ctx.fill();ctx.fillStyle='#0F172A';rr(x-220,y-150,440,250,20);ctx.fill();
  ctx.fillStyle=K.belt;ctx.fillRect(x-520,y+100,1040,40);for(let i=0;i<14;i++){ctx.fillStyle='#475569';ctx.fillRect(x-520+((i*80+t*120)%1040),y+104,8,32);}
  ctx.fillStyle=on?C.red:'#64748B';ctx.beginPath();ctx.arc(x+240,y-190,16,0,7);ctx.fill();ctx.restore();}
function buildScenes(){A={};
  A.belt0=aw('belt',0);A.orange0=aw('orange',0);A.colour0=aw('colour',0);
  A.xr1=aw('xrays',1);A.two1=aw('two',1);A.en1=aw('energies',1);
  A.cloth2=aw('cloth',2);A.food2=aw('food',2);A.metal2=aw('metal',2);A.blocks2=aw('blocks',2);
  A.comp3=aw('comparing',3);A.made3=aw('made',3);A.paints3=aw('paints',3);
  A.orange4=aw('orange',4);A.clothes4=aw('clothes',4);A.food4=aw('food',4);A.paper4=aw('paper',4);A.plast4=aw('plastics',4);
  A.blue5=aw('blue',5);A.keys5=aw('keys',5);A.coins5=aw('coins',5);A.tools5=aw('tools',5);A.green5=aw('green',5);A.alu5=aw('aluminium',5);A.glass5=aw('glass',5);
  A.black6=aw('black',6);A.dense6=aw('dense',6);A.second6=aw('second',6);
  A.twist=aw('twist',7);A.expl7=aw('explosives',7);A.orange7=aw('orange',7);A.lad7=aw('laddoos',7);
  A.scr8=aw('screeners',8);A.shapes8=aw('shapes',8);A.metal8=aw('metal',8);
  A.trouble9=aw('trouble',9);A.clue9=aw('clue',9);
  buildFromLines([sHook,sTwo,sPass,sPaint,sOrange,sBlueGreen,sBlack,sTwist,sStudy,sPayoff],[1,0,0,0,0,0,1,0,0,1]);}
function sHook(t,a,b){bgDark();monitor(300,880,440,560);
  const g=clamp(prog(t,A.orange0-.3,.6));suitcase(300,900,300,380,'#475569');if(g>0){ctx.globalAlpha=g;suitcase(300,900,300,380,K.org);ctx.globalAlpha=1;}
  shirt(250,860,120,'rgba(255,237,213,.6)');laddoo(350,980,40,'rgba(255,237,213,.6)');
  photoHost(t,{x:850,y:780,sc:.78,poses:[[0,'idle'],[A.belt0,'point']],exprs:[[0,'serious'],[A.orange0,'suspicious']]});
  inAt(t,A.belt0-.1,p=>scaled(300,520,p,()=>label(0,0,'BELT STOPPED',{size:46,col:C.red,fg:'#fff'})));
  inAt(t,A.colour0-.1,p=>scaled(540,1360,p,()=>bigText(0,0,'WHY ORANGE?',96,K.org,{stroke:'#fff'})));
  headline(t,'YOUR BAG ON SCREEN',.05,{y:280,size:96,col:C.navy});}
function sTwo(t,a,b){bgStudio('#E0F2FE','#BAE6FD');machine(t,540,1000,1);
  const p=(t*0.25)%1;suitcase(lerp(-100,1180,p),1030,180,130,'#475569');
  if(t>A.xr1-.1){for(let i=0;i<6;i++){ctx.strokeStyle=K.ray+(0.4+0.4*Math.sin(t*8+i))+')';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(540,800);ctx.lineTo(380+i*64,1090);ctx.stroke();}}
  inAt(t,A.two1-.1,p=>scaled(300,620,p,()=>label(0,0,'LOW ENERGY',{size:44,col:K.grn,fg:'#fff'})));
  inAt(t,A.en1-.2,p=>scaled(780,620,p,()=>label(0,0,'HIGH ENERGY',{size:44,col:C.red,fg:'#fff'})));
  inAt(t,a+.3,p=>scaled(540,1300,p,()=>label(0,0,'X-RAYS SHOT THROUGH YOUR BAG',{size:42,col:C.navy,fg:'#fff'})));
  headline(t,'TWO X-RAY SHOTS',a+.05,{y:300,col:'#0369A1',fg:'#fff',size:104});}
function sPass(t,a,b){bgDark();const rows=[[700,'cloth',shirt,A.cloth2,1],[960,'food',null,A.food2,1],[1220,'metal',wrench,A.metal2,0]];
  rows.forEach(([y,nm,fn,at,pass])=>{if(t<at-.2)return;const p=clamp(prog(t,at-.2,.5));ctx.globalAlpha=p;
    for(let i=0;i<5;i++){const ph=(t*1.2+i/5)%1;const xx=lerp(80,pass?1000:500,ph);ctx.fillStyle=K.ray+'.9)';ctx.beginPath();ctx.arc(xx,y+(i-2)*14,8,0,7);ctx.fill();}
    if(fn===shirt)shirt(540,y,150,'#FDE68A');else if(fn===wrench)wrench(540,y,220,'#94A3B8');else laddoo(540,y,60,'#FBBF24');
    ctx.fillStyle=pass?K.grn:K.bad;ctx.font='56px Anton';ctx.textAlign='left';ctx.fillText(pass?'PASSES':'BLOCKED',740,y+20);ctx.globalAlpha=1;});
  inAt(t,A.blocks2-.1,p=>scaled(540,1400,p,()=>bigText(0,0,'HEAVY = BLOCKS',84,C.gold,{stroke:C.navy})));
  headline(t,'LIGHT vs HEAVY',a+.05,{y:300,col:C.gold,fg:C.navy,size:112});}
function sPaint(t,a,b){bgStudio('#F5F3FF','#DDD6FE');monitor(540,900,760,560);
  const p=clamp(prog(t,A.paints3-.2,.8));const g=v=>`rgba(148,163,184,${1-p})`;
  suitcase(540,920,560,420,'#334155');
  [[400,860,K.org,0],[600,880,K.blu,1],[480,1020,K.grn,2],[680,1030,K.org,3]].forEach(([x,y,c,i])=>{ctx.fillStyle='#94A3B8';ctx.beginPath();ctx.arc(x,y,60,0,7);ctx.fill();if(p>0){ctx.globalAlpha=p;ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,60,0,7);ctx.fill();ctx.globalAlpha=1;}});
  inAt(t,A.comp3-.1,p=>scaled(540,520,p,()=>label(0,0,'COMPARE LOW vs HIGH',{size:46,col:C.navy,fg:'#fff'})));
  inAt(t,A.made3-.1,p=>scaled(540,1300,p,()=>label(0,0,'WHAT IS IT MADE OF?',{size:46,col:'#7C3AED',fg:'#fff'})));
  inAt(t,A.paints3-.1,p=>scaled(540,1410,p,()=>bigText(0,0,'PAINTED BY MATERIAL',72,'#7C3AED',{stroke:'#fff'})));
  headline(t,'COMPUTER GUESSES',a+.05,{y:300,col:'#7C3AED',fg:'#fff',size:100});}
function sOrange(t,a,b){bgDark();ctx.fillStyle=K.scr;rr(100,520,880,860,30);ctx.fill();
  inAt(t,A.clothes4-.1,p=>scaled(320,760,p,()=>shirt(0,0,240,K.org)));
  inAt(t,A.food4-.1,p=>scaled(760,760,p,()=>{laddoo(-50,0,60,K.org);laddoo(60,20,60,'#FB923C');}));
  inAt(t,A.paper4-.1,p=>scaled(320,1130,p,()=>{ctx.fillStyle=K.org;rr(-110,-140,220,280,10);ctx.fill();ctx.fillStyle='rgba(0,0,0,.25)';for(let i=0;i<6;i++)ctx.fillRect(-80,-100+i*40,160,10);}));
  inAt(t,A.plast4-.1,p=>scaled(760,1130,p,()=>bottle(0,0,260,K.org)));
  note(540,1440,'Exact colours vary by scanner maker',{size:26,col:'rgba(255,255,255,.75)'});
  headline(t,'ORANGE = ORGANIC',a+.05,{y:300,col:K.org,fg:'#fff',size:104});}
function sBlueGreen(t,a,b){bgDark();ctx.fillStyle=K.scr;rr(100,520,880,860,30);ctx.fill();
  inAt(t,A.keys5-.1,p=>scaled(300,720,p,()=>key(0,0,220,K.blu)));
  inAt(t,A.coins5-.1,p=>scaled(540,720,p,()=>{coin(-40,0,50,K.blu);coin(40,20,50,'#60A5FA');}));
  inAt(t,A.tools5-.1,p=>scaled(790,720,p,()=>wrench(0,0,240,K.blu,-.5)));
  if(t>A.green5-.2){ctx.strokeStyle='rgba(255,255,255,.2)';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(140,950);ctx.lineTo(940,950);ctx.stroke();}
  inAt(t,A.alu5-.1,p=>scaled(360,1150,p,()=>{ctx.fillStyle=K.grn;rr(-80,-130,160,260,30);ctx.fill();ctx.fillStyle='rgba(255,255,255,.3)';ctx.fillRect(-80,-80,160,16);}));
  inAt(t,A.glass5-.1,p=>scaled(720,1150,p,()=>bottle(0,0,300,K.grn)));
  inAt(t,A.blue5-.1,p=>scaled(540,590,p,()=>label(0,0,'BLUE = METAL',{size:50,col:K.blu,fg:'#fff'})));
  inAt(t,A.green5-.1,p=>scaled(540,1000,p,()=>label(0,0,'GREEN = IN-BETWEEN',{size:50,col:K.grn,fg:'#fff'})));
  headline(t,'BLUE AND GREEN',a+.05,{y:300,col:K.blu,fg:'#fff',size:110});}
function sBlack(t,a,b){bgStudio('#F1F5F9','#CBD5E1');monitor(540,900,700,560);suitcase(540,920,520,400,K.org);
  if(t>A.black6-.2){ctx.fillStyle=K.blk;rr(450,840,180,160,14);ctx.fill();}
  if(t>A.second6-.3){const r=90+Math.sin(t*6)*6;ctx.strokeStyle=C.red;ctx.lineWidth=14;ctx.beginPath();ctx.arc(540,920,r+40,0,7);ctx.stroke();ctx.beginPath();ctx.moveTo(540+(r+40)*.7,920+(r+40)*.7);ctx.lineTo(720,1110);ctx.stroke();}
  inAt(t,A.dense6-.1,p=>scaled(540,1300,p,()=>label(0,0,'TOO DENSE TO SEE THROUGH',{size:46,col:K.blk,fg:'#fff'})));
  inAt(t,A.second6-.1,p=>scaled(540,1410,p,()=>bigText(0,0,'SECOND LOOK',90,C.red,{stroke:'#fff'})));
  headline(t,'BLACK = HIDDEN',a+.05,{y:300,col:K.blk,fg:'#fff',size:112});}
function sTwist(t,a,b){studio(t,{zoom:1.05,dim:.15});photoHost(t,{x:810,y:780,sc:1.0,enter:a,poses:[[a,'point'],[A.lad7-.3,'explain']],exprs:[[a,'suspicious'],[A.expl7,'serious'],[A.lad7,'smirk']]});
  inAt(t,A.expl7-.1,p=>scaled(290,780,p,()=>label(0,0,'EXPLOSIVES: ORGANIC',{size:46,col:K.org,fg:'#fff'})));
  inAt(t,A.orange7-.1,p=>scaled(290,900,p,()=>label(0,0,'SHOW UP ORANGE',{size:46,col:'#fff',fg:C.navy})));
  inAt(t,A.lad7-.1,p=>scaled(290,1080,p,()=>{laddoo(-60,0,60,K.org);laddoo(60,10,60,'#FB923C');label(0,110,'LADDOOS TOO',{size:40,col:C.gold,fg:C.navy});}));
  headline(t,'THE TWIST',a+.05,{y:280,col:C.red,fg:'#fff',size:110});}
function sStudy(t,a,b){bgDark();monitor(540,900,760,560);suitcase(540,920,560,420,'rgba(71,85,105,.8)');
  [[420,860,K.org],[640,900,K.org],[520,1030,K.blu]].forEach(([x,y,c])=>{ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y,80,50,.3,0,7);ctx.fill();});
  const m=eIO(clamp(prog(t,A.shapes8-.4,1.2)));const mx=lerp(420,640,m),my=lerp(860,900,m);ctx.strokeStyle='#fff';ctx.lineWidth=12;ctx.beginPath();ctx.arc(mx,my,110,0,7);ctx.stroke();ctx.beginPath();ctx.moveTo(mx+78,my+78);ctx.lineTo(mx+170,my+170);ctx.stroke();
  inAt(t,A.shapes8-.1,p=>scaled(540,1300,p,()=>label(0,0,'SHAPE + DENSITY + COLOUR',{size:46,col:K.org,fg:'#fff'})));
  inAt(t,A.metal8-.1,p=>scaled(540,1410,p,()=>bigText(0,0,'NOT JUST METAL',84,C.gold,{stroke:C.navy})));
  headline(t,'READING ORANGE',a+.05,{y:300,col:K.org,fg:'#fff',size:110});}
function sPayoff(t,a,b){studio(t,{zoom:lerp(1.03,1.1,eIO(prog(t,a,b-a)))});photoHost(t,{x:800,y:760,sc:1.05,enter:a,poses:[[a,'explain'],[A.clue9-.4,'point']],exprs:[[a,'happy'],[A.clue9,'smirk']]});
  suitcase(280,900,260,320,K.org);
  inAt(t,A.trouble9-.1,p=>scaled(280,660,p,()=>label(0,0,'NOT TROUBLE',{size:46,col:K.grn,fg:'#fff'})));
  inAt(t,A.clue9-.1,p=>scaled(280,1140,p,()=>label(0,0,'FIRST CLUE',{size:56,col:C.gold,fg:C.navy})));
  headline(t,'ORANGE = CLUE',a+.05,{y:280,col:K.org,fg:'#fff',size:112});dust(t,'rgba(255,255,255,.6)',30);}
