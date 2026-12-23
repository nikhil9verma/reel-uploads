const aw=(w,li,last=0)=>{let r=null;for(const x of WORDS)if(x[3]===li&&norm(x[0])===norm(w)){r=x[1];if(!last)return r;}if(r!==null)return r;console.error('anchor missing',w,li);return LS(li);};
const G='#16A34A',SKIN='#A9714B',STEEL='#94A3B8';
function txt(s,x,y,size,col,font='Anton'){ctx.save();ctx.font=`${size}px ${font}`;ctx.fillStyle=col;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(s,x,y);ctx.restore();}
function path(P,w,col){ctx.save();ctx.strokeStyle=col;ctx.lineWidth=w;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();P.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();ctx.restore();}
function bolt(x,y,s,col=C.gold,a=1){ctx.save();ctx.globalAlpha=a;ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle=col;ctx.beginPath();[[10,-60],[-34,8],[-4,8],[-14,60],[34,-14],[4,-14]].forEach(([a,b],i)=>i?ctx.lineTo(a,b):ctx.moveTo(a,b));ctx.closePath();ctx.fill();ctx.restore();}
function puff(x,y,t,{n=9,R=150,dir=0,spread=.7,col='255,255,255',s=1,k=0}={}){ctx.save();for(let i=0;i<n;i++){const p=(t*1.5+i/n+k)%1,a=dir+(rand(i+3)-.5)*spread*2;ctx.fillStyle=`rgba(${col},${.8*(1-p)})`;ctx.beginPath();ctx.arc(x+Math.cos(a)*R*p*s,y+Math.sin(a)*R*p*s,(10+38*p)*s,0,7);ctx.fill();}ctx.restore();}
function spark(x,y,t,n=10,R=70,col='#FDE047'){ctx.save();ctx.strokeStyle=col;ctx.lineWidth=6;ctx.lineCap='round';for(let i=0;i<n;i++){const p=(t*3+rand(i))%1,a=rand(i+20)*6.28;ctx.globalAlpha=1-p;ctx.beginPath();ctx.moveTo(x+Math.cos(a)*R*p,y+Math.sin(a)*R*p);ctx.lineTo(x+Math.cos(a)*R*(p+.28),y+Math.sin(a)*R*(p+.28));ctx.stroke();}ctx.restore();}
function person(x,y,s,col='#F59E0B',{arms=0,walk=0,hair='#1F1410',cap=null,legs='#1E3A8A',stache=0,grey=0}={}){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.strokeStyle=legs;ctx.lineWidth=22;ctx.lineCap='round';const w=Math.sin(walk)*18;ctx.beginPath();ctx.moveTo(-13,-55);ctx.lineTo(-15+w,-8);ctx.moveTo(13,-55);ctx.lineTo(15-w,-8);ctx.stroke();ctx.strokeStyle=col;ctx.lineWidth=17;ctx.beginPath();ctx.moveTo(-28,-112);ctx.lineTo(-54,-74-arms*80);ctx.moveTo(28,-112);ctx.lineTo(54,-74-arms*80);ctx.stroke();ctx.fillStyle=col;rr(-34,-126,68,78,18);ctx.fill();ctx.fillStyle=SKIN;ctx.beginPath();ctx.arc(0,-155,29,0,7);ctx.fill();ctx.fillStyle=grey?'#CBD5E1':hair;ctx.beginPath();ctx.arc(0,-163,30,Math.PI,0);ctx.fill();if(cap){ctx.fillStyle=cap;ctx.beginPath();ctx.arc(0,-165,32,Math.PI,0);ctx.fill();ctx.fillRect(-4,-170,46,9);}
  ctx.fillStyle='#111';ctx.beginPath();ctx.arc(-10,-153,3.5,0,7);ctx.arc(10,-153,3.5,0,7);ctx.fill();if(stache){ctx.fillStyle=grey?'#E2E8F0':'#111';rr(-15,-144,30,8,4);ctx.fill();}ctx.restore();}
function card(x,y,w,h,s,size,col,fg,p){scaled(x,y,p,()=>{ctx.fillStyle=col;ctx.shadowColor='rgba(0,0,0,.25)';ctx.shadowBlur=24;rr(-w/2,-h/2,w,h,26);ctx.fill();ctx.shadowBlur=0;txt(s,0,3,size,fg);});}
// ---------- reel 65: petrol pump fires, it's not your phone, it's static on you ----------
const RED='#DC2626',VAP='167,139,250';
function dispenser(x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle='#475569';rr(-150,-20,300,30,8);ctx.fill();ctx.fillStyle=RED;rr(-125,-520,250,505,24);ctx.fill();ctx.fillStyle='#fff';rr(-100,-490,200,150,12);ctx.fill();ctx.fillStyle='#0F172A';rr(-85,-475,170,55,6);ctx.fill();txt('₹ 500',0,-447,40,'#4ADE80');txt('PETROL',0,-378,44,RED);ctx.fillStyle='#7F1D1D';rr(-85,-290,170,230,14);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=16;ctx.beginPath();ctx.moveTo(125,-120);ctx.bezierCurveTo(230,-60,210,-360,140,-300);ctx.stroke();ctx.restore();}
function nozzle(x,y,s,rot=0){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);ctx.fillStyle=STEEL;rr(-190,-14,140,28,10);ctx.fill();ctx.fillStyle='#111';rr(-70,-34,150,68,16);ctx.fill();ctx.save();ctx.translate(60,10);ctx.rotate(.9);rr(-20,-28,190,56,18);ctx.fill();ctx.restore();ctx.strokeStyle='#111';ctx.lineWidth=12;ctx.beginPath();ctx.moveTo(-40,30);ctx.quadraticCurveTo(-10,120,110,130);ctx.stroke();ctx.restore();}
function armHand(x,y,s,rot=0,col=C.blue){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);ctx.fillStyle=col;rr(-62,110,124,420,24);ctx.fill();ctx.fillStyle=SKIN;rr(-54,20,108,120,34);ctx.fill();rr(-50,-90,27,140,13);ctx.fill();rr(-18,-20,26,60,12);ctx.fill();rr(10,-14,25,60,12);ctx.fill();rr(34,0,22,56,11);ctx.fill();ctx.restore();}
function carBody(x,y,s,col='#2563EB',cut=0){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(-400,-60);ctx.lineTo(-400,-190);ctx.quadraticCurveTo(-390,-220,-300,-225);ctx.lineTo(-210,-350);ctx.quadraticCurveTo(-195,-370,-160,-370);ctx.lineTo(90,-370);ctx.quadraticCurveTo(130,-370,160,-340);ctx.lineTo(240,-225);ctx.lineTo(370,-195);ctx.quadraticCurveTo(410,-185,410,-130);ctx.lineTo(410,-60);ctx.closePath();ctx.fill();ctx.fillStyle='#E0F2FE';ctx.beginPath();ctx.moveTo(-255,-228);ctx.lineTo(-180,-335);ctx.lineTo(-40,-335);ctx.lineTo(-40,-228);ctx.closePath();ctx.fill();ctx.beginPath();ctx.moveTo(-15,-228);ctx.lineTo(-15,-335);ctx.lineTo(95,-335);ctx.lineTo(195,-228);ctx.closePath();ctx.fill();ctx.fillStyle='rgba(255,255,255,.8)';rr(-10,-195,60,14,7);ctx.fill();ctx.strokeStyle='rgba(0,0,0,.3)';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(-28,-225);ctx.lineTo(-28,-70);ctx.moveTo(195,-225);ctx.lineTo(180,-70);ctx.stroke();for(const w of [-240,250]){ctx.fillStyle='#111';ctx.beginPath();ctx.arc(w,-60,68,0,7);ctx.fill();ctx.fillStyle='#CBD5E1';ctx.beginPath();ctx.arc(w,-60,34,0,7);ctx.fill();}ctx.fillStyle='#1E293B';ctx.beginPath();ctx.arc(-335,-165,17,0,7);ctx.fill();ctx.restore();}
function charges(x,y,w,h,n,t,p=1){ctx.save();for(let i=0;i<n*p;i++){const X=x+(rand(i+2)-.5)*w+Math.sin(t*5+i)*5,Y=y+(rand(i+31)-.5)*h+Math.cos(t*4+i*2)*5;ctx.fillStyle=C.gold;ctx.shadowColor=C.gold;ctx.shadowBlur=18;ctx.beginPath();ctx.arc(X,Y,19,0,7);ctx.fill();ctx.shadowBlur=0;ctx.fillStyle=C.navy;ctx.fillRect(X-10,Y-3,20,6);if(i%2)ctx.fillRect(X-3,Y-10,6,20);}ctx.restore();}
function vapour(x,y,w,t,a=1){ctx.save();for(let i=0;i<16;i++){const p=(t*.35+i/16)%1;ctx.fillStyle=`rgba(${VAP},${.42*(1-p)*a})`;ctx.beginPath();ctx.arc(x+(rand(i)-.5)*w+Math.sin(t*2+i)*20,y-p*230,34+44*p,0,7);ctx.fill();}ctx.restore();}
function flame(x,y,s,t){for(const [k,c] of [[1,'#F97316'],[.66,'#FBBF24'],[.34,'#FEF3C7']]){ctx.save();ctx.translate(x,y);ctx.scale(s*k,s*k);const f=Math.sin(t*17+k*9)*14;ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(-70,0);ctx.quadraticCurveTo(-95,-95,-20+f*.5,-140);ctx.quadraticCurveTo(-15,-190,f,-230);ctx.quadraticCurveTo(30,-150,60,-115);ctx.quadraticCurveTo(95,-55,70,0);ctx.closePath();ctx.fill();ctx.restore();}}
function noPhone(x,y,r){ctx.save();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.restore();phone(x,y,r*1.25,{});ctx.save();ctx.strokeStyle=RED;ctx.lineWidth=r*.17;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.stroke();ctx.beginPath();ctx.moveTo(x-r*.7,y-r*.7);ctx.lineTo(x+r*.7,y+r*.7);ctx.stroke();ctx.restore();}
function buildScenes(){A={};
  A.fire0=aw('fire',0);A.phone0=aw('phone.',0);A.you0=aw('you.',0);
  A.sign1=aw('sign.',1);A.fear1=aw('fear',1);A.spark1=aw('spark',1);
  A.am2=aw('American',2);A.no2=aw('no',2);A.not2=aw('Not',2);
  A.what3=aw('what',3);A.hund3=aw('hundred',3);A.stat3=aw('static',3);
  A.slide4=aw('slide',4);A.rub4=aw('rub',4);A.charge4=aw('charges',4);
  A.shock5=aw('shock',5);A.door5=aw('door',5);A.wint5=aw('winter.',5);
  A.reach6=aw('reach',6);A.vap6=aw('vapour',6);A.snap6=aw('Snap.',6);
  A.twist=aw('twist.',7);A.liq7=aw('liquid',7);A.vap7=aw('vapour',7);
  A.india8=aw('India,',8);A.staff8=aw('staff',8);A.rare8=aw('rare.',8);
  A.climb9=aw('climb',9);A.touch9=aw('touch',9);A.away9=aw('away',9);
  A.still10=aw('Still',10);A.rule10=aw('rule.',10);A.who10=aw('who',10);A.real10=aw('real',10);
  buildFromLines([sHook,sSign,sZero,sStatic,sSlide,sDoor,sSnap,sTwist,sStaff,sSelf,sPayoff],[1,0,0,1,0,0,0,1,0,0,1]);}
function sHook(t,a,b){bgDark();dispenser(210,1240,1.15);const f=clamp(prog(t,A.fire0-.1,.3));if(f>0&&t<A.phone0+.1){flame(210,650,.8*f,t);}
  photoHost(t,{x:800,y:830,sc:.88,poses:[[0,'explain'],[A.you0-.35,'point']],exprs:[[0,'serious'],[A.you0-.3,'surprised']]});
  if(t>A.phone0-.35){const p=pop(t,A.phone0-.35);scaled(500,640,p,()=>phone(0,0,230,{}));cross(500,640,80,prog(t,A.phone0-.05,.35));}
  if(t>A.you0-.1){charges(800,900,420,480,16,t);inAt(t,A.you0-.1,p=>scaled(500,1090,p,()=>label(0,0,"IT'S YOU",{size:104,col:C.gold,fg:C.navy})));}
  headline(t,'NOT YOUR PHONE',.05,{y:280,size:112,col:RED,fg:'#fff'});}
function sSign(t,a,b){bgStudio('#FEF9C3','#FDE68A');ctx.fillStyle='#64748B';ctx.fillRect(330,900,26,520);const sw=Math.sin(t*2)*.03;ctx.save();ctx.translate(343,690);ctx.rotate(sw);scaled(0,0,pop(t,a+.05),()=>{ctx.fillStyle='#fff';ctx.shadowColor='rgba(0,0,0,.25)';ctx.shadowBlur=26;rr(-250,-190,500,500,30);ctx.fill();ctx.shadowBlur=0;noPhone(0,0,150);txt('NO MOBILE PHONES',0,240,56,RED);});ctx.restore();
  dispenser(800,1420,1.05);inAt(t,A.fear1-.1,p=>{phone(640,1130,300*p,{rot:-.25});});
  if(t>A.spark1-.15){spark(730,985,t,16,130,'#F97316');bolt(730,985,1.3,C.orange);}
  inAt(t,A.spark1-.1,p=>scaled(300,1210,p,()=>label(0,0,'ONE SPARK?',{size:76,col:C.orange,fg:'#fff'})));
  headline(t,'AT EVERY PUMP',a+.05,{y:300,col:C.navy,fg:C.gold,size:120});}
function sZero(t,a,b){bgStudio('#E0F2FE','#BAE6FD');for(let k=0;k<5;k++){const p=eOut(clamp(prog(t,a+.1+k*.18,.4)));if(p>0)paper(lerp(1300,300+k*120,p),730+Math.abs(k-2)*24,300,390,(k-2)*.09,7);}
  const m=(t-a)*1.3;ctx.save();ctx.translate(540+Math.sin(m)*250,740+Math.cos(m*1.3)*50);ctx.fillStyle='rgba(186,230,253,.45)';ctx.beginPath();ctx.arc(0,0,120,0,7);ctx.fill();ctx.strokeStyle=C.navy;ctx.lineWidth=22;ctx.stroke();ctx.lineCap='round';ctx.lineWidth=34;ctx.beginPath();ctx.moveTo(90,90);ctx.lineTo(180,190);ctx.stroke();ctx.restore();
  inAt(t,A.no2-.15,p=>scaled(540,1130,p,()=>bigText(0,0,'0',330,RED,{stroke:'#fff'})));
  inAt(t,A.no2+.25,p=>scaled(540,1330,p,()=>label(0,0,'FIRES PROVEN TO BE A PHONE',{size:56,col:C.navy,fg:'#fff'})));
  if(t>A.not2)sparkle(540,1130,prog(t,A.not2,.8),C.gold,14,330);
  note(540,1420,'Sources: US FCC and Petroleum Equipment Institute',{size:28});
  headline(t,'THEY CHECKED',a+.05,{y:300,col:C.blue,fg:'#fff',size:124});}
function sStatic(t,a,b){bgStudio('#EDE9FE','#DDD6FE');const n=Math.floor(clamp(prog(t,A.hund3-.4,1))*9);for(let k=0;k<n;k++)paper(265+(rand(k)-.5)*50,1120-k*26,330,200,(rand(k+5)-.5)*.2,3);
  photoHost(t,{x:810,y:800,sc:1.0,enter:a,poses:[[a,'shrug'],[A.hund3-.3,'explain'],[A.stat3-.3,'point']],exprs:[[a,'suspicious'],[A.stat3-.2,'surprised']]});
  counter(270,610,0,150,t,A.hund3-.4,.9,v=>Math.round(v)+(v>149?'+':''),200,'#6D28D9',{stroke:'#fff'});
  inAt(t,A.hund3+.4,p=>scaled(270,752,p,()=>label(0,0,'REPORTS',{size:56,col:C.navy,fg:'#fff'})));
  inAt(t,A.stat3-.15,p=>{scaled(285,1000,p,()=>{ctx.rotate(-.12);label(0,0,'STATIC',{size:120,col:C.gold,fg:C.navy});});spark(285,960,t,14,250);});
  note(270,1290,'Petroleum Equipment Institute, US',{size:25});
  headline(t,'THE REAL SUSPECT',a+.05,{y:280,col:'#6D28D9',fg:'#fff',size:108});}
function sSlide(t,a,b){bgStudio('#E0F2FE','#BFDBFE');const m=clamp(prog(t,A.slide4-.1,1.2)),q=clamp(prog(t,A.rub4-.3,2));
  ctx.fillStyle='#475569';rr(80,1080,620,150,50);ctx.fill();ctx.save();ctx.translate(140,1100);ctx.rotate(-.18);ctx.fillStyle='#334155';rr(-60,-480,150,520,60);ctx.fill();ctx.restore();ctx.strokeStyle='rgba(255,255,255,.25)';ctx.lineWidth=5;for(let k=0;k<5;k++){ctx.beginPath();ctx.moveTo(180+k*110,1090);ctx.lineTo(180+k*110,1215);ctx.stroke();}
  const x=lerp(330,790,eIO(m));if(m<1)person(x,1160+Math.sin(t*20)*4,2.6,C.orange,{});else person(x,1330,2.6,C.orange,{arms:.25});
  if(t>A.rub4-.2)for(let k=0;k<5;k++)bolt(300+k*85,1070+Math.sin(t*12+k)*12,.55,C.gold,.6+.4*Math.sin(t*16+k*2));
  charges(x,960,270,430,18,t,q);
  inAt(t,A.rub4-.1,p=>scaled(300,560,p,()=>label(0,0,'RUB...',{size:90,col:C.orange,fg:'#fff'})));
  inAt(t,A.charge4-.2,p=>scaled(720,560,p,()=>label(0,0,'YOU CHARGE UP',{size:74,col:C.gold,fg:C.navy})));
  headline(t,'SLIDE OFF THE SEAT',a+.05,{y:300,col:C.navy,fg:'#fff',size:104});}
function sDoor(t,a,b){bgStudio('#CBD5E1','#E2E8F0');ctx.fillStyle='#92400E';ctx.fillRect(560,430,520,1100);ctx.fillStyle='#78350F';rr(620,500,400,380,14);ctx.fill();rr(620,960,400,470,14);ctx.fill();ctx.fillStyle='#CBD5E1';ctx.beginPath();ctx.arc(650,920,58,0,7);ctx.fill();ctx.fillStyle='#94A3B8';rr(590,900,230,42,20);ctx.fill();
  const q=eIO(clamp(prog(t,a,A.shock5-a)));armHand(lerp(120,440,q),935,1.05,Math.PI/2-.05);if(t>A.shock5-.1){spark(565,900,t,16,150);bolt(560,900,1.5,C.gold);}
  ctx.fillStyle='#fff';for(let i=0;i<40;i++){ctx.beginPath();ctx.arc((rand(i)*W+Math.sin(t+i)*30),(rand(i+50)*H+t*130)%H,5+rand(i+9)*7,0,7);ctx.fill();}
  inAt(t,A.shock5-.1,p=>scaled(290,680,p,()=>{ctx.rotate(-.1);bigText(0,0,'TIK!',190,C.orange,{stroke:'#fff'});}));
  inAt(t,A.wint5-.3,p=>scaled(300,1240,p,()=>label(0,0,'DRY WINTER AIR',{size:60,col:C.blue,fg:'#fff'})));
  headline(t,'YOU KNOW THIS ONE',a+.05,{y:300,col:C.orange,fg:'#fff',size:106});}
function sSnap(t,a,b){const sn=t>A.snap6;shake(t,A.snap6,.6,34);bgDark();ctx.fillStyle='#2563EB';ctx.fillRect(0,470,520,960);ctx.fillStyle='#1D4ED8';ctx.fillRect(0,1220,520,210);ctx.fillStyle='#0F172A';ctx.beginPath();ctx.arc(330,900,120,0,7);ctx.fill();ctx.strokeStyle='#94A3B8';ctx.lineWidth=14;ctx.stroke();nozzle(520,890,1.2,.05);
  vapour(400,890,260,t,clamp(prog(t,A.vap6-.5,.6)));const q=eIO(clamp(prog(t,a,A.snap6-a)));armHand(lerp(1080,790,q),lerp(860,830,q),1.05,-Math.PI/2+.1,C.orange);charges(lerp(1000,870,q),830,190,200,9,t);
  inAt(t,A.vap6-.2,p=>{if(!sn)scaled(330,650,p,()=>label(0,0,'PETROL VAPOUR',{size:62,col:'#7C3AED',fg:'#fff'}));});
  if(sn){const f=1-clamp(prog(t,A.snap6,.5));ctx.fillStyle=`rgba(255,255,255,${f*.8})`;ctx.fillRect(0,0,W,H);spark(660,830,t,22,240);bolt(660,830,2,C.gold);scaled(560,1210,pop(t,A.snap6),()=>{ctx.rotate(-.08);bigText(0,0,'SNAP!',260,C.gold,{stroke:RED});});}
  headline(t,'NOW THE NOZZLE',a+.05,{y:290,col:'#7C3AED',fg:'#fff',size:114});}
function sTwist(t,a,b){studio(t,{zoom:1.05,dim:.35});ctx.save();ctx.fillStyle='rgba(255,255,255,.22)';rr(90,790,400,420,30);ctx.fill();ctx.fillStyle='#F59E0B';rr(104,1010,372,186,24);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=10;rr(90,790,400,420,30);ctx.stroke();ctx.restore();vapour(290,1000,300,t,1);
  if(t>A.vap7-.15)flame(290,960,1.25*pop(t,A.vap7-.15),t);
  photoHost(t,{x:810,y:800,sc:1.0,enter:a,poses:[[a,'point'],[A.liq7-.2,'explain'],[A.vap7-.3,'shock']],exprs:[[a,'suspicious'],[A.vap7-.2,'surprised']]});
  inAt(t,A.liq7-.2,p=>{scaled(290,1110,p,()=>label(0,0,'LIQUID',{size:60,col:C.navy,fg:'#fff'}));cross(450,1110,40,prog(t,A.liq7+.3,.35));});
  inAt(t,A.vap7-.1,p=>scaled(290,560,p,()=>label(0,0,'VAPOUR BURNS',{size:70,col:'#7C3AED',fg:'#fff'})));
  headline(t,'THE TWIST',a+.05,{y:280,col:RED,fg:'#fff',size:120});}
function sStaff(t,a,b){bgStudio('#DCFCE7','#BBF7D0');ctx.fillStyle='#94A3B8';ctx.fillRect(0,1290,W,140);dispenser(900,1300,1.2);carBody(330,1330,.95,'#2563EB');ctx.save();ctx.strokeStyle='#111';ctx.lineWidth=14;ctx.beginPath();ctx.moveTo(810,1000);ctx.bezierCurveTo(760,1260,640,1240,570,1160);ctx.stroke();ctx.restore();person(690,1310,2.3,G,{cap:G,legs:'#1E293B',arms:.15+.05*Math.sin(t*3)});nozzle(550,1125,.55,0);
  inAt(t,A.staff8-.2,p=>scaled(690,800,p,()=>label(0,0,'STAFF',{size:64,col:G,fg:'#fff'})));
  inAt(t,A.rare8-.25,p=>{scaled(330,660,p,()=>label(0,0,'VERY RARE',{size:92,col:C.navy,fg:'#4ADE80'}));});tick(330,820,64,prog(t,A.rare8,.4));
  headline(t,"IN INDIA? DON'T PANIC",a+.05,{y:300,col:G,fg:'#fff',size:94});}
function sSelf(t,a,b){bgStudio('#FFEDD5','#FED7AA');const T2=t>A.touch9-.25;if(!T2){carBody(540,1230,1.15,'#DC2626');const m=Math.sin(t*5);person(540+m*90,1260,2.0,C.blue,{walk:t*10});ctx.save();ctx.strokeStyle=C.navy;ctx.lineWidth=16;ctx.lineCap='round';ctx.beginPath();ctx.arc(540,700,110,.3,5.6);ctx.stroke();ctx.restore();cross(540,700,84,prog(t,A.climb9,.35));
    inAt(t,A.climb9-.1,p=>scaled(540,1370,p,()=>label(0,0,'NO IN AND OUT',{size:80,col:RED,fg:'#fff'})));}
  else{const p=pop(t,A.touch9-.25);ctx.fillStyle='#DC2626';rr(-40,520,560,880,40);ctx.fill();ctx.fillStyle='#E0F2FE';rr(40,570,420,260,30);ctx.fill();ctx.fillStyle='#FCA5A5';rr(300,900,160,36,18);ctx.fill();const q=eIO(clamp(prog(t,A.touch9-.25,.5)));armHand(lerp(1100,660,q),1060,1.15,-Math.PI/2,C.blue);if(q>=1){const z=clamp(prog(t,A.touch9+.25,1));charges(lerp(690,250,z),1100,240,220,10,t,1-z*.8);spark(560,1050,t,8,80);}
    scaled(780,650,p,()=>label(0,0,'TOUCH METAL',{size:76,col:G,fg:'#fff'}));inAt(t,A.away9-.2,q2=>scaled(700,1330,q2,()=>label(0,0,'AWAY FROM THE NOZZLE',{size:62,col:C.navy,fg:C.gold})));}
  headline(t,'FILLING IT YOURSELF?',a+.05,{y:300,col:C.navy,fg:'#fff',size:98});}
function sPayoff(t,a,b){bgDark();const r=t>A.who10-.3;photoHost(t,{x:800,y:800,sc:1.0,enter:a,poses:[[a,'explain'],[A.who10-.3,'point']],exprs:[[a,'serious'],[A.who10-.2,'smirk']]});
  if(!r){inAt(t,a+.2,p=>scaled(280,730,p,()=>noPhone(0,0,170)));inAt(t,A.rule10-.3,p=>scaled(280,1010,p,()=>label(0,0,"IT'S THE RULE",{size:70,col:RED,fg:'#fff'})));}
  else{charges(800,860,460,520,18,t);inAt(t,A.who10-.2,p=>{bolt(280,720,3*p,C.gold);spark(280,720,t,18,230);});inAt(t,A.real10-.2,p=>scaled(285,1030,p,()=>label(0,0,'THE REAL SPARK',{size:64,col:C.gold,fg:C.navy})));inAt(t,A.real10+.2,p=>scaled(285,1160,p,()=>label(0,0,'= YOU',{size:96,col:RED,fg:'#fff'})));}
  headline(t,r?'NOW YOU KNOW':'KEEP IT AWAY',a+.05,{y:280,col:r?C.gold:C.blue,fg:r?C.navy:'#fff',size:118});}
