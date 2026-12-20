// ---------- reel 55: why every Indian says "Xerox" (Carlson 1938 Astoria, 20+ rejections, xerography: charge, expose, toner, fuse, Xerox 914 1959) ----------
const K={grey:'#CBD5E1',dark:'#334155',drum:'#16A34A',toner:'#111827',heat:'#F97316'};
const aw=(w,li,last=0)=>{let r=null;for(const x of WORDS)if(x[3]===li&&norm(x[0])===norm(w)){r=x[1];if(!last)return r;}if(r!==null)return r;console.error('anchor missing',w,li);return LS(li);};
function copier(x,y,s,t,light=0){ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  ctx.fillStyle='#E2E8F0';rr(-260,-120,520,330,26);ctx.fill();ctx.fillStyle='#94A3B8';rr(-280,-170,560,60,16);ctx.fill();
  if(light>0){const lx=-240+((t*260)%480);ctx.fillStyle=`rgba(167,243,208,${.8*light})`;ctx.fillRect(lx,-170,30,60);}
  ctx.fillStyle=K.dark;rr(-200,-60,400,24,10);ctx.fill();ctx.fillStyle='#fff';rr(-170,40,340,30,6);ctx.fill();
  ctx.fillStyle='#22C55E';ctx.beginPath();ctx.arc(200,-40,16,0,7);ctx.fill();ctx.fillStyle='#64748B';rr(-240,140,480,50,10);ctx.fill();ctx.restore();}
function stamp(x,y,txt,p,col=C.red,rot=-.15){if(p<=0)return;ctx.save();ctx.translate(x,y);ctx.rotate(rot);const s=lerp(1.8,1,clamp(p*1.4));ctx.scale(s,s);ctx.globalAlpha=clamp(p*2);
  ctx.strokeStyle=col;ctx.lineWidth=8;rr(-170,-50,340,100,12);ctx.stroke();ctx.fillStyle=col;ctx.font='64px Anton';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(txt,0,4);ctx.restore();}
function plate(x,y,w,h,col='#A8A29E'){ctx.fillStyle=col;rr(x-w/2,y-h/2,w,h,12);ctx.fill();ctx.fillStyle='rgba(250,204,21,.55)';rr(x-w/2+14,y-h/2+14,w-28,h-28,8);ctx.fill();}
function drum(x,y,r,t,signs=1,wipe=0){ctx.save();ctx.translate(x,y);ctx.fillStyle=K.drum;ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fill();ctx.strokeStyle='#14532D';ctx.lineWidth=10;ctx.stroke();
  ctx.rotate(t*.8);ctx.font=`${r*.28}px Anton`;ctx.textAlign='center';ctx.textBaseline='middle';
  for(let k=0;k<10;k++){const a=k/10*Math.PI*2;const gone=wipe>0&&(k%3!==0)&&k/10<wipe;if(signs&&!gone){ctx.fillStyle='#FDE047';ctx.fillText('+',Math.cos(a)*r*.72,Math.sin(a)*r*.72);}}ctx.restore();}
function heatWaves(x,y,t,n=3,col=K.heat){ctx.save();ctx.strokeStyle=col;ctx.lineWidth=7;ctx.lineCap='round';for(let i=0;i<n;i++){ctx.beginPath();for(let k=0;k<=20;k++){const yy=y-k*7,xx=x+(i-1)*44+Math.sin(k*.6+t*6+i)*10;k?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy);}ctx.stroke();}ctx.restore();}
function buildScenes(){A={};
  A.xerox0=aw('xerox.',0);A.rej0=aw('rejected',0);A.twenty0=aw('twenty',0);
  A.york1=aw('york,',1);A.carl1=aw('chester',1);A.hand1=aw('hand.',1);
  A.room2=aw('room,',2);A.plate2=aw('plate',2);A.hand2=aw('handkerchief.',2);
  A.slide3=aw('slide',3);A.lamp3=aw('lamp,',3);A.powder3=aw('powder.',3);A.words3=aw('words',3);
  A.ten4=aw('ten,',4);A.ast4=aw('astoria.',4);A.first4=aw('first',4);
  A.rej5=aw('rejections.',5);A.ibm5=aw('i',5);A.ge5=aw('general',5);A.no5=aw('no.',5);
  A.shop6=aw('shop',6);
  A.drum7=aw('drum',7);A.light7=aw('light',7);A.white7=aw('white',7);A.wipes7=aw('wipes',7);
  A.toner8=aw('toner',8);A.left8=aw('left.',8);A.letters8=aw('letters.',8);
  A.twist=aw('twist.',9);A.plastic9=aw('plastic.',9);A.rollers9=aw('rollers',9);A.warm9=aw('warm.',9);
  A.years10=aw('years',10);A.sale10=aw('sale.',10);A.word10=aw('word',10);
  buildFromLines([sHook,sNY,sRoom,sMagic,sFirst,sNo,sHow,sDrum,sToner,sTwist,sPayoff],[1,0,0,0,0,0,0,0,0,1,1]);}
function sHook(t,a,b){bgStudio('#E0F2FE','#BAE6FD');copier(290,880,.8,t,1);
  inAt(t,A.xerox0-.3,p=>scaled(330,600,p,()=>bubble(0,0,400,100,'1 XEROX PLEASE!',{size:38,col:'#fff',fg:C.navy})));
  photoHost(t,{x:810,y:800,sc:.8,poses:[[0,'point'],[A.rej0,'shrug']],exprs:[[0,'excited'],[A.rej0,'surprised']]});
  inAt(t,A.twenty0-.1,p=>stamp(300,1220,'REJECTED 20+',p));
  headline(t,'PHOTOCOPY = XEROX?',.05,{y:280,size:96,col:C.navy});}
function sNY(t,a,b){bgStudio('#F5F5F4','#D6D3D1');ctx.fillStyle='rgba(15,27,45,.75)';
  [[60,130,420],[200,100,560],[310,150,360],[470,110,640],[590,140,420],[740,120,520],[870,150,380]].forEach(([x,w,h])=>ctx.fillRect(x,1420-h,w,h));
  inAt(t,A.york1-.2,p=>scaled(540,620,p,()=>bigText(0,0,'1938',140,C.red,{stroke:'#fff'})));
  inAt(t,A.carl1-.1,p=>scaled(540,780,p,()=>label(0,0,'CHESTER CARLSON',{size:56,col:C.gold,fg:C.navy})));
  inAt(t,A.hand1-.5,p=>{for(let i=0;i<3;i++)paper(330+i*210,1050+i*20,200,260,-.1+i*.1,6);scaled(540,1300,p,()=>label(0,0,'COPYING PATENTS BY HAND',{size:40,col:'#fff',fg:C.navy}));});
  headline(t,'NEW YORK',a+.05,{y:300,col:C.navy,fg:'#fff',size:120});}
function sRoom(t,a,b){bgDark();
  inAt(t,A.room2-.1,p=>scaled(540,520,p,()=>label(0,0,'TINY LAB, ASTORIA',{size:50,col:'#fff',fg:C.navy})));
  inAt(t,A.plate2-.2,p=>scaled(540,930,p,()=>plate(0,0,520,340)));
  inAt(t,A.hand2-.5,p=>{const x=540+Math.sin(t*9)*120;ctx.save();ctx.globalAlpha=p;ctx.fillStyle='#F8FAFC';ctx.beginPath();ctx.ellipse(x,900,120,70,.3,0,7);ctx.fill();ctx.restore();
    for(let i=0;i<6;i++){const sx=330+rand(i+Math.floor(t*8))*420,sy=780+rand(i*3+Math.floor(t*8))*300;ctx.fillStyle='#FDE047';ctx.font='50px Anton';ctx.fillText('+',sx,sy);} });
  inAt(t,A.hand2,p=>scaled(540,1250,p,()=>label(0,0,'STATIC CHARGE',{size:56,col:C.gold,fg:C.navy})));
  headline(t,'RUB, RUB, RUB',a+.05,{y:300,col:C.gold,fg:C.navy,size:120});}
function sMagic(t,a,b){bgDark();plate(540,1000,560,360);
  inAt(t,A.slide3-.1,p=>{ctx.save();ctx.globalAlpha=.6*p;ctx.fillStyle='#BAE6FD';rr(330,lerp(700,880,p),420,240,8);ctx.fill();ctx.restore();});
  inAt(t,A.lamp3-.1,p=>{ctx.save();ctx.fillStyle='#FDE047';ctx.shadowColor='#FDE047';ctx.shadowBlur=80*p;ctx.beginPath();ctx.arc(540,560,60,0,7);ctx.fill();ctx.restore();
    ctx.fillStyle=`rgba(253,224,71,${.25*(1-clamp(prog(t,A.lamp3+.3,.6)))})`;ctx.beginPath();ctx.moveTo(500,600);ctx.lineTo(260,1180);ctx.lineTo(820,1180);ctx.lineTo(580,600);ctx.fill();});
  inAt(t,A.powder3-.1,p=>{for(let i=0;i<60;i++){const px=300+rand(i)*480,py=lerp(700,820+rand(i+2)*360,p);ctx.fillStyle='rgba(120,113,108,.8)';ctx.beginPath();ctx.arc(px,py,4,0,7);ctx.fill();}});
  inAt(t,A.words3-.1,p=>scaled(540,1000,p,()=>{ctx.fillStyle='#1C1917';ctx.font='64px Anton';ctx.textAlign='center';ctx.fillText('10-22-38',0,-20);ctx.fillText('ASTORIA',0,60);}));
  headline(t,'THE FIRST TRY',a+.05,{y:300,col:'#FDE047',fg:C.navy,size:116});}
function sFirst(t,a,b){bgStudio('#FEF3C7','#FDE68A');ctx.save();ctx.translate(540,900);ctx.rotate(-.04);ctx.fillStyle='#FFFBEB';rr(-380,-260,760,520,20);ctx.fill();ctx.strokeStyle='#A16207';ctx.lineWidth=6;ctx.stroke();
  const p=clamp(prog(t,A.ten4-.1,1.2));ctx.fillStyle='#292524';ctx.font='110px Anton';ctx.textAlign='center';ctx.globalAlpha=p;ctx.fillText('10-22-38',0,-30);ctx.globalAlpha=clamp(prog(t,A.ast4-.2,.4));ctx.fillText('ASTORIA',0,110);ctx.restore();
  inAt(t,A.first4-.1,p=>scaled(540,1300,p,()=>label(0,0,"WORLD'S FIRST PHOTOCOPY",{size:52,col:C.red,fg:'#fff'})));
  sparkle(540,900,prog(t,A.first4,1),C.gold,14,420);
  headline(t,'22 OCT 1938',a+.05,{y:300,col:C.navy,fg:'#fff',size:120});}
function sNo(t,a,b){bgStudio('#FEE2E2','#FECACA');
  [['IBM',A.ibm5,560],['GENERAL ELECTRIC',A.ge5,800],['+ MANY MORE',A.no5-.2,1040]].forEach(([n,at,y],i)=>{inAt(t,at-.1,p=>{scaled(540,y,p,()=>{ctx.fillStyle='#fff';rr(-330,-80,660,160,18);ctx.fill();ctx.fillStyle=C.navy;ctx.font='54px Anton';ctx.textAlign='center';ctx.fillText(n,0,18);});
    stamp(800,y+20,'NO',clamp(prog(t,at+.25,.4)),C.red,-.2+i*.1);});});
  note(540,1230,'Over 20 firms turned him down (APS, U. of Rochester)',{size:26});
  headline(t,'REJECTED',a+.05,{y:300,col:C.red,fg:'#fff',size:130});}
function sHow(t,a,b){bgStudio('#E0E7FF','#C7D2FE');copier(540,920,1.25,t,1);
  inAt(t,A.shop6-.3,p=>scaled(860,560,p,()=>bigText(0,0,'?',200,C.red,{stroke:'#fff'})));
  inAt(t,A.shop6,p=>scaled(540,1300,p,()=>label(0,0,'YOUR PHOTOCOPY SHOP',{size:46,col:C.navy,fg:'#fff'})));
  headline(t,'HOW IT WORKS',a+.05,{y:300,col:C.blue,fg:'#fff',size:116});}
function sDrum(t,a,b){bgDark();const wipe=clamp(prog(t,A.wipes7-.3,1));drum(540,820,230,t,1,wipe);
  inAt(t,A.drum7-.1,p=>scaled(540,520,p,()=>label(0,0,'DRUM + STATIC CHARGE',{size:46,col:C.gold,fg:C.navy})));
  inAt(t,A.light7-.1,p=>{paper(220,1220,220,280,-.05,0);ctx.save();ctx.strokeStyle='rgba(167,243,208,.9)';ctx.lineWidth=14;ctx.setLineDash([30,20]);ctx.beginPath();ctx.moveTo(300,1120);ctx.lineTo(lerp(300,470,p),lerp(1120,960,p));ctx.stroke();ctx.restore();});
  inAt(t,A.white7-.1,p=>scaled(720,1230,p,()=>label(0,0,'WHITE AREAS LOSE CHARGE',{size:38,col:'#fff',fg:C.navy})));
  headline(t,'STEP 1: LIGHT',a+.05,{y:300,col:'#A7F3D0',fg:C.navy,size:116});}
function sToner(t,a,b){bgStudio('#F1F5F9','#CBD5E1');ctx.fillStyle='#fff';rr(190,520,700,800,20);ctx.fill();
  const p=clamp(prog(t,A.toner8-.2,1.2));ctx.save();ctx.font='150px Anton';ctx.textAlign='center';ctx.fillStyle=`rgba(17,24,39,${p})`;ctx.fillText('ABC',540,900);ctx.restore();
  for(let i=0;i<80;i++){const tx=220+rand(i)*640,ty=lerp(500,560+rand(i+7)*700,clamp(p*1.3-rand(i)*.3));ctx.fillStyle=K.toner;ctx.beginPath();ctx.arc(tx,ty,5,0,7);ctx.fill();}
  inAt(t,A.toner8-.1,p=>scaled(540,1100,p,()=>label(0,0,'TONER POWDER',{size:50,col:C.navy,fg:'#fff'})));
  inAt(t,A.letters8-.1,p=>scaled(540,1230,p,()=>label(0,0,'STICKS TO CHARGE = LETTERS',{size:40,col:C.gold,fg:C.navy})));
  headline(t,'STEP 2: TONER',a+.05,{y:300,col:C.navy,fg:'#fff',size:116});}
function sTwist(t,a,b){studio(t,{zoom:1.05,dim:.15});photoHost(t,{x:820,y:780,sc:1.0,enter:a,poses:[[a,'point'],[A.warm9-.3,'explain']],exprs:[[a,'suspicious'],[A.warm9,'happy']]});
  inAt(t,A.plastic9-.1,p=>scaled(290,700,p,()=>label(0,0,'TONER = PLASTIC',{size:48,col:'#fff',fg:C.navy})));
  inAt(t,A.rollers9-.1,p=>{scaled(290,930,p,()=>{ctx.fillStyle='#B91C1C';ctx.beginPath();ctx.arc(-70,0,62,0,7);ctx.fill();ctx.fillStyle='#64748B';ctx.beginPath();ctx.arc(70,0,62,0,7);ctx.fill();});heatWaves(220,850,t);});
  inAt(t,A.warm9-.1,p=>scaled(290,1180,p,()=>label(0,0,'WARM COPIES!',{size:56,col:K.heat,fg:'#fff'})));
  headline(t,'THE TWIST',a+.05,{y:280,col:C.red,fg:'#fff',size:110});}
function sPayoff(t,a,b){bgStudio('#E0F2FE','#BAE6FD');copier(280,880,.7,t,0);
  photoHost(t,{x:810,y:800,sc:1.0,enter:a,poses:[[a,'explain'],[A.word10-.3,'point']],exprs:[[a,'happy'],[A.word10,'smirk']]});
  inAt(t,A.years10-.1,p=>scaled(280,560,p,()=>bigText(0,0,'1959',130,C.red,{stroke:'#fff'})));
  inAt(t,A.sale10-.1,p=>scaled(280,1160,p,()=>label(0,0,'XEROX 914 COPIER',{size:42,col:C.navy,fg:'#fff'})));
  inAt(t,A.word10-.1,p=>scaled(300,1260,p,()=>label(0,0,'NOW A WORD',{size:50,col:C.gold,fg:C.navy})));
  headline(t,'REJECTED → EVERYWHERE',a+.05,{y:280,col:C.blue,fg:'#fff',size:86});}
