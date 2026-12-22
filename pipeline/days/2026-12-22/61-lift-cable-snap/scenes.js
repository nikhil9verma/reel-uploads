// ---------- reel 61: what if the lift cable snaps (Empire State 1945, rope redundancy, overspeed governor, wedge safeties, don't climb out) ----------
const aw=(w,li,last=0)=>{let r=null;for(const x of WORDS)if(x[3]===li&&norm(x[0])===norm(w)){r=x[1];if(!last)return r;}if(r!==null)return r;console.error('anchor missing',w,li);return LS(li);};
const G='#16A34A',STEEL='#94A3B8';
function txt(s,x,y,size,col,font='Anton'){ctx.save();ctx.font=`${size}px ${font}`;ctx.fillStyle=col;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(s,x,y);ctx.restore();}
function ln(x0,y0,x1,y1,w,col){ctx.save();ctx.strokeStyle=col;ctx.lineWidth=w;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();ctx.restore();}
function shaft(cx,w,off,{y0=400,y1=1430,gap=230,lab=null,dark=1}={}){ctx.save();ctx.beginPath();ctx.rect(cx-w/2-60,y0,w+120,y1-y0);ctx.clip();ctx.fillStyle=dark?'#1B2136':'#CBD5E1';ctx.fillRect(cx-w/2-60,y0,w+120,y1-y0);
  ctx.fillStyle=dark?'#0E1222':'#94A3B8';ctx.fillRect(cx-w/2,y0,w,y1-y0);for(let y=y0-gap+((off%gap)+gap)%gap;y<y1+gap;y+=gap){ctx.fillStyle=dark?'#2B3352':'#64748B';ctx.fillRect(cx-w/2-60,y,60,26);ctx.fillRect(cx+w/2,y,60,26);}
  ctx.fillStyle=STEEL;ctx.fillRect(cx-w/2+6,y0,14,y1-y0);ctx.fillRect(cx+w/2-20,y0,14,y1-y0);ctx.restore();}
function person(x,y,s,col='#F59E0B',arms=0){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle='#8D5A3B';ctx.beginPath();ctx.arc(0,-150,26,0,7);ctx.fill();ctx.fillStyle='#1F1410';ctx.beginPath();ctx.arc(0,-158,27,Math.PI,0);ctx.fill();
  ctx.fillStyle=col;rr(-32,-120,64,72,18);ctx.fill();ctx.strokeStyle=col;ctx.lineWidth=16;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-26,-106);ctx.lineTo(-52,-70-arms*80);ctx.moveTo(26,-106);ctx.lineTo(52,-70-arms*80);ctx.stroke();ctx.fillStyle='#1E3A8A';ctx.fillRect(-26,-52,22,52);ctx.fillRect(4,-52,22,52);ctx.restore();}
// lift car: x,y = centre of the roof
function car(x,y,s,{arms=0,who=1,open=0,col='#CBD5E1'}={}){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle='#475569';ctx.fillRect(-130,-18,260,22);ctx.fillStyle=col;ctx.fillRect(-120,0,240,300);ctx.fillStyle='#FEF3C7';ctx.fillRect(-100,18,200,262);
  ctx.fillStyle='#FDE68A';ctx.fillRect(-60,18,120,12);if(who)person(0,280,1.15,'#DB2777',arms);const w=100*(1-open);ctx.fillStyle='rgba(100,116,139,.35)';ctx.fillRect(-100,18,w,262);ctx.fillRect(100-w,18,w,262);ctx.fillStyle='#475569';ctx.fillRect(-130,298,260,20);ctx.restore();}
function frayed(x,y,dir,t,k=0){ctx.save();ctx.strokeStyle=STEEL;ctx.lineWidth=9;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x,y);for(let i=1;i<=8;i++)ctx.lineTo(x+Math.sin(t*9+i*.7+k)*i*4,y+dir*i*18);ctx.stroke();ctx.restore();}
function spark(x,y,t,n=10,R=70){ctx.save();ctx.strokeStyle='#FDE047';ctx.lineWidth=5;ctx.lineCap='round';for(let i=0;i<n;i++){const p=(t*3+rand(i))%1,a=rand(i+20)*6.28;ctx.globalAlpha=1-p;ctx.beginPath();ctx.moveTo(x+Math.cos(a)*R*p,y+Math.sin(a)*R*p);ctx.lineTo(x+Math.cos(a)*R*(p+.25),y+Math.sin(a)*R*(p+.25));ctx.stroke();}ctx.restore();}
function govWheel(x,y,r,ang,out=0,lit=0){ctx.save();ctx.translate(x,y);ctx.rotate(ang);if(lit){ctx.shadowColor=C.gold;ctx.shadowBlur=50*lit;}ctx.fillStyle='#334155';ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fill();ctx.shadowBlur=0;ctx.strokeStyle=STEEL;ctx.lineWidth=r*.1;ctx.stroke();ctx.fillStyle='#64748B';for(let k=0;k<4;k++){ctx.rotate(Math.PI/2);ctx.fillRect(-r*.05,0,r*.1,r*.9);}
  ctx.fillStyle=C.orange;for(let k=0;k<2;k++){ctx.save();ctx.rotate(k*Math.PI+Math.PI/4);ctx.beginPath();ctx.arc(r*lerp(.42,.98,out),0,r*.2,0,7);ctx.fill();ctx.restore();}ctx.fillStyle=C.gold;ctx.beginPath();ctx.arc(0,0,r*.14,0,7);ctx.fill();ctx.restore();}
function up(x,y,s,col,a=1){ctx.save();ctx.globalAlpha=a;ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(x,y-s);ctx.lineTo(x+s*.7,y);ctx.lineTo(x+s*.28,y);ctx.lineTo(x+s*.28,y+s*.8);ctx.lineTo(x-s*.28,y+s*.8);ctx.lineTo(x-s*.28,y);ctx.lineTo(x-s*.7,y);ctx.closePath();ctx.fill();ctx.restore();}
function buildScenes(){A={};
  A.snap0=aw('snapped.',0);A.fell0=aw('fell',0);A.lived0=aw('lived.',0);
  A.fog1=aw('fog',1);A.hit1=aw('hit',1);A.ropes1=aw('ropes.',1);
  A.fall2=aw('fall',2);A.imp2=aw('impossible.',2);
  A.several3=aw('several',3);A.many3=aw('many',3);
  A.broke4=aw('broke?',4);A.wheel4=aw('wheel',4);A.watch4=aw('watching',4);
  A.fast5=aw('fast,',5);A.swing5=aw('swing',5);A.lock5=aw('lock',5);
  A.wedges6=aw('wedges',6);A.bite6=aw('bite',6);A.stop6=aw('stop.',6);
  A.twist=aw('twist.',7);A.cut7=aw('cut',7);
  A.air8=aw('air',8);A.pile8=aw('pile',8);A.cushion8=aw('cushion.',8);
  A.climb9=aw('climbing',9);A.move9=aw('move.',9);
  A.alarm10=aw('alarm,',10);A.stay10=aw('stay',10);A.wait10=aw('wait.',10);A.plenty10=aw('plenty',10);
  buildFromLines([sHook,sPlane,sYours,sRopes,sWheel,sGov,sWedge,sTwist,sCushion,sClimb,sPayoff],[1,0,1,0,0,0,0,1,0,0,1]);}
function sHook(t,a,b){const v=clamp(prog(t,A.fell0-.2,.5));shake(t,A.snap0,.5,22);bgDark();const off=-Math.max(0,t-A.fell0+.2)*1500;shaft(290,320,off);
  const y=700+Math.sin(t*14)*6*v;if(t<A.snap0)for(let k=0;k<4;k++)ln(230+k*40,400,230+k*40,y,8,STEEL);else for(let k=0;k<4;k++){frayed(230+k*40,y-10,-1,t,k);if(v<1)frayed(230+k*40,400-v*200,1,t,k+3);}
  car(290,y,1,{arms:v});const fl=Math.max(0,Math.round(75*(1-clamp(prog(t,A.fell0,A.lived0-A.fell0)))));
  if(t>A.fell0-.1){label(290,1200,'FLOOR '+fl,{size:64,col:C.red,fg:'#fff'});}
  photoHost(t,{x:800,y:830,sc:.8,poses:[[0,'shock'],[A.lived0-.2,'point']],exprs:[[0,'surprised'],[A.lived0,'surprised']]});
  inAt(t,A.lived0-.15,p=>scaled(290,1090,p,()=>label(0,0,'SHE LIVED',{size:60,col:G,fg:'#fff'})));
  headline(t,'EVERY CABLE SNAPPED',.05,{y:280,size:92,col:C.red,fg:'#fff'});}
function sPlane(t,a,b){const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#64748B');g.addColorStop(1,'#CBD5E1');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);shake(t,A.hit1,.5,26);
  ctx.fillStyle='#475569';for(let i=0;i<9;i++)ctx.fillRect(i*130-20,1100-rand(i)*220,110,900);
  ctx.fillStyle='#8B7E6B';ctx.fillRect(610,900,320,1100);ctx.fillRect(650,620,240,300);ctx.fillRect(700,500,140,130);ctx.fillRect(757,400,26,110);ctx.fillStyle='#FDE68A';for(let r=0;r<16;r++)for(let c=0;c<5;c++)if(rand(r*5+c)>.35)ctx.fillRect(668+c*44,650+r*46,20,26);
  const p=clamp(prog(t,a-.1,A.hit1-a+.25)),px=lerp(-150,640,p),py=lerp(640,740,p);if(p<1){ctx.save();ctx.translate(px,py);ctx.rotate(.1);ctx.fillStyle='#1E293B';rr(-130,-20,240,40,20);ctx.fill();ctx.beginPath();ctx.moveTo(-20,0);ctx.lineTo(-70,95);ctx.lineTo(-20,95);ctx.lineTo(45,0);ctx.closePath();ctx.fill();ctx.beginPath();ctx.moveTo(-125,-6);ctx.lineTo(-150,-70);ctx.lineTo(-110,-70);ctx.lineTo(-80,-10);ctx.closePath();ctx.fill();ctx.fillStyle='rgba(255,255,255,.55)';ctx.beginPath();ctx.ellipse(118,0,7,48,0,0,7);ctx.fill();ctx.restore();}
  if(t>A.hit1){const q=prog(t,A.hit1,1);ctx.save();const gg=ctx.createRadialGradient(690,745,10,690,745,230);gg.addColorStop(0,`rgba(255,220,120,${.95-.45*q})`);gg.addColorStop(1,'rgba(255,140,40,0)');ctx.fillStyle=gg;ctx.fillRect(400,480,560,560);ctx.restore();}
  for(let i=0;i<7;i++){ctx.fillStyle='rgba(241,245,249,.32)';ctx.beginPath();ctx.ellipse((i*210+t*40)%1400-150,620+i*110,300,60,0,0,7);ctx.fill();}
  inAt(t,A.ropes1-.4,p=>scaled(300,1240,p,()=>{ctx.fillStyle='#fff';rr(-210,-130,420,260,30);ctx.fill();for(let k=0;k<4;k++){frayed(-90+k*60,-105,1,t*.4,k);}txt('LIFT ROPES WRECKED',0,95,42,C.red);}));
  headline(t,'NEW YORK, 1945',a+.05,{y:280,col:C.navy,fg:'#fff',size:108});}
function sYours(t,a,b){bgStudio('#E0F2FE','#BAE6FD');ctx.fillStyle='#F8FAFC';ctx.fillRect(70,520,440,880);ctx.fillStyle='#38BDF8';for(let r=0;r<6;r++)for(let c=0;c<2;c++){ctx.fillRect(c?430:92,560+r*140,58,80);}
  shaft(290,200,0,{y0:530,y1:1400,gap:145,dark:0});const y=850+Math.sin(t*1.6)*60;ln(290,530,290,y,8,'#334155');car(290,y,.62);
  photoHost(t,{x:800,y:830,sc:.9,enter:a,poses:[[a,'shrug'],[A.imp2-.3,'point']],exprs:[[a,'suspicious'],[A.imp2,'happy']]});
  inAt(t,A.imp2-.35,p=>scaled(290,1200,p,()=>label(0,0,'ALMOST IMPOSSIBLE',{size:50,col:G,fg:'#fff'})));
  headline(t,'YOUR LIFT TOO?',a+.05,{y:280,col:C.blue,fg:'#fff',size:112});}
function sRopes(t,a,b){bgStudio('#F1F5F9','#E2E8F0');ctx.fillStyle='#334155';rr(290,440,500,70,20);ctx.fill();
  for(let k=0;k<6;k++){const p=clamp(prog(t,A.several3-.2+k*.12,.3));ln(390+k*60,510,390+k*60,lerp(510,820,p),14,k%2?'#64748B':'#475569');if(p>=1){ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(390+k*60,600,24,0,7);ctx.fill();txt(k+1,390+k*60,602,30,C.navy);}}
  car(540,830,1.05);
  for(let k=0;k<4;k++)inAt(t,A.many3-.15+k*.22,p=>scaled(k<2?170:910,k%2?1200:960,p,()=>{ctx.fillStyle=C.orange;ctx.beginPath();ctx.moveTo(-70,70);ctx.lineTo(-50,-40);ctx.lineTo(50,-40);ctx.lineTo(70,70);ctx.closePath();ctx.fill();ctx.strokeStyle=C.orange;ctx.lineWidth=14;ctx.beginPath();ctx.arc(0,-52,24,Math.PI,0);ctx.stroke();txt('LOAD',0,22,40,'#fff');}));
  inAt(t,A.many3-.1,p=>scaled(540,1290,p,()=>label(0,0,'MANY TIMES THE FULL LOAD',{size:52,col:C.navy,fg:C.gold})));
  headline(t,'NOT ONE ROPE',a+.05,{y:300,col:C.navy,fg:'#fff',size:120});}
function sWheel(t,a,b){bgDark();shaft(400,360,t>A.broke4?-(t-A.broke4)*500:0,{y0:640});const br=t>A.broke4;for(let k=0;k<4;k++){if(!br)ln(340+k*40,640,340+k*40,960,9,STEEL);else frayed(340+k*40,950,-1,t,k);}car(400,960,1,{arms:br?1:0});
  const sp=br?14:4;ln(700,560,700,1420,7,C.gold);ln(560,1010,700,1010,7,C.gold);govWheel(780,560,80+20*clamp(prog(t,A.wheel4-.2,.3)),t*sp,0,clamp(prog(t,A.wheel4-.2,.3)));
  inAt(t,A.watch4-.2,p=>scaled(780,760,p,()=>{ctx.fillStyle='#fff';ctx.beginPath();ctx.ellipse(0,0,88,50,0,0,7);ctx.fill();ctx.fillStyle=C.blue;ctx.beginPath();ctx.arc(Math.sin(t*4)*18,8,32,0,7);ctx.fill();ctx.fillStyle='#000';ctx.beginPath();ctx.arc(Math.sin(t*4)*18,8,14,0,7);ctx.fill();}));
  inAt(t,A.watch4,p=>scaled(840,1180,p,()=>label(0,0,'SPEED CHECK',{size:46,col:C.gold,fg:C.navy})));
  headline(t,'IF THEY ALL BROKE?',a+.05,{y:290,col:C.red,fg:'#fff',size:100});}
function sGov(t,a,b){bgStudio('#EDE9FE','#DDD6FE');const out=eOut(clamp(prog(t,A.swing5-.1,.5))),lk=t>A.lock5;const te=Math.min(t,A.lock5);const ang=(te-a)*lerp(5,12,clamp(prog(te,A.fast5,.6)));
  const oy=lk?0:(t*900)%60;ln(800,460,800,1420,16,'#B45309');ctx.fillStyle='#FDE68A';for(let y=460+oy;y<1420;y+=60)ctx.fillRect(792,y,16,14);
  govWheel(500,860,290,ang,out,lk?1:0);const q=clamp(prog(t,A.lock5-.1,.25));ctx.fillStyle=C.red;ctx.fillRect(lerp(690,742,q),810,50,100);ctx.fillRect(lerp(870,810,q),810,50,100);if(lk)spark(800,860,t,12,110);
  inAt(t,A.swing5,p=>scaled(400,1250,p,()=>label(0,0,'WEIGHTS SWING OUT',{size:48,col:C.orange,fg:'#fff'})));
  inAt(t,A.lock5,p=>scaled(790,1350,p,()=>label(0,0,'ROPE LOCKED',{size:48,col:C.red,fg:'#fff'})));
  note(540,488,'Called an overspeed governor. Simplified drawing.',{size:28});
  headline(t,'TOO FAST? CLICK.',a+.05,{y:300,col:'#6D28D9',fg:'#fff',size:108});}
function sWedge(t,a,b){bgStudio('#F1F5F9','#CBD5E1');const st=t>A.bite6,q=clamp(prog(t,A.wedges6-.1,.4)),k=clamp(prog(t,A.bite6-.1,.25));shake(t,A.bite6,.35,18);
  const te=Math.min(t,A.bite6+.15);for(const x of [200,820]){ctx.fillStyle='#94A3B8';ctx.fillRect(x,440,60,980);ctx.fillStyle='#64748B';for(let y=440+((te*-900)%90+90)%90;y<1420;y+=90)ctx.fillRect(x,y,60,10);}
  car(540,560,1.5,{arms:st?0:1});ctx.fillStyle='#334155';ctx.fillRect(330,1040,420,60);
  for(const s of [-1,1]){ctx.save();ctx.translate(540+s*lerp(195,232,k),lerp(1240,1130,q));ctx.scale(s,1);ctx.fillStyle=C.red;ctx.beginPath();ctx.moveTo(48,-90);ctx.lineTo(48,90);ctx.lineTo(-50,90);ctx.lineTo(0,-90);ctx.closePath();ctx.fill();ctx.restore();if(st&&t<A.stop6+.4)spark(540+s*285,1130,t+s,12,100);}
  inAt(t,A.wedges6,p=>scaled(540,1200,p,()=>label(0,0,'WEDGES',{size:52,col:C.red,fg:'#fff'})));
  inAt(t,A.stop6-.1,p=>scaled(540,1340,p,()=>label(0,0,'STOPPED',{size:84,col:G,fg:'#fff'})));
  headline(t,'THEY BITE THE RAILS',a+.05,{y:290,col:C.red,fg:'#fff',size:98});}
function sTwist(t,a,b){studio(t,{zoom:1.05,dim:.2});const c=t>A.cut7;ln(230,440,230,c?790:1330,18,C.gold);if(c){ctx.fillStyle='rgba(0,0,0,0)';frayed(230,790,1,t);ln(230,1110,230,1330,18,C.gold);frayed(230,1110,-1,t,2);}
  photoHost(t,{x:790,y:800,sc:1.0,enter:a,poses:[[a,'point'],[A.cut7-.2,'shock']],exprs:[[a,'suspicious'],[A.cut7,'surprised']]});
  inAt(t,A.cut7-.1,p=>scaled(250,950,p,()=>label(0,0,'CUT TOO',{size:72,col:C.red,fg:'#fff'})));
  inAt(t,a+.5,p=>scaled(270,560,p,()=>label(0,0,'SAFETY ROPE',{size:46,col:C.navy,fg:C.gold})));
  headline(t,'THE TWIST',a+.05,{y:280,col:C.red,fg:'#fff',size:120});}
function sCushion(t,a,b){bgDark();shaft(540,420,-Math.max(0,A.cushion8-t)*400);const y=lerp(560,800,clamp(prog(t,a,A.cushion8-a)));for(let k=0;k<3;k++)frayed(480+k*60,y-10,-1,t,k);car(540,y,1.15,{arms:t<A.cushion8?1:0});
  for(let k=0;k<4;k++){const pa=clamp(prog(t,A.air8-.2,.3));const m=((t*1.4+k/4)%1);up(410+k*88,1300-m*90,44,'#7DD3FC',pa*(1-m*.6));}
  const n=Math.floor(clamp(prog(t,A.pile8-.2,.7))*7);ctx.strokeStyle=STEEL;ctx.lineWidth=14;for(let k=0;k<n;k++){ctx.beginPath();ctx.ellipse(540+(k%2?12:-12),1405-k*20,165-k*8,24,0,0,7);ctx.stroke();}
  inAt(t,A.air8-.1,p=>scaled(200,1010,p,()=>label(0,0,'TRAPPED AIR',{size:46,col:'#0284C7',fg:'#fff'})));
  inAt(t,A.pile8,p=>scaled(870,1210,p,()=>label(0,0,'COILED CABLE',{size:46,col:C.orange,fg:'#fff'})));
  note(540,488,'Likely explanation, per Guinness World Records and Elevator World',{size:27,col:'rgba(255,255,255,.8)'});
  headline(t,'WHAT SAVED HER?',a+.05,{y:290,col:G,fg:'#fff',size:106});}
function sClimb(t,a,b){bgStudio('#FEE2E2','#FECACA');const mv=clamp(prog(t,A.move9-.15,.35))*70;ctx.fillStyle='#64748B';ctx.fillRect(120,440,130,990);ctx.fillRect(830,440,130,990);ctx.fillStyle='#1E293B';ctx.fillRect(250,440,580,990);ctx.fillStyle='#94A3B8';ctx.fillRect(120,960,150,50);ctx.fillRect(810,960,150,50);ctx.fillStyle='#CBD5E1';ctx.fillRect(250,960,580,14);
  car(540,680+mv,1.6,{who:0,open:1});person(540,1128+mv,1.3,C.blue,.9);
  inAt(t,A.climb9-.1,p=>{cross(540,860,130,p);});
  inAt(t,A.move9-.15,p=>{scaled(180,700,p,()=>{ctx.rotate(Math.PI);up(0,0,80,C.red);});scaled(900,700,p,()=>{ctx.rotate(Math.PI);up(0,0,80,C.red);});scaled(540,1330,p,()=>label(0,0,'IT CAN SUDDENLY MOVE',{size:56,col:C.red,fg:'#fff'}));});
  headline(t,"DON'T CLIMB OUT",a+.05,{y:290,col:C.red,fg:'#fff',size:112});}
function sPayoff(t,a,b){bgStudio('#DCFCE7','#BBF7D0');photoHost(t,{x:800,y:800,sc:1.0,enter:a,poses:[[a,'explain'],[A.stay10-.2,'point'],[A.plenty10-.2,'explain']],exprs:[[a,'serious'],[A.plenty10-.2,'happy']]});
  inAt(t,A.alarm10-.3,p=>scaled(280,600,p,()=>{ctx.fillStyle=C.gold;ctx.beginPath();ctx.arc(0,0,84,0,7);ctx.fill();ctx.fillStyle=C.navy;ctx.beginPath();ctx.arc(0,-8,34,Math.PI,0);ctx.lineTo(44,30);ctx.lineTo(-44,30);ctx.closePath();ctx.fill();ctx.beginPath();ctx.arc(0,40,12,0,7);ctx.fill();}));
  [['1. PRESS ALARM',A.alarm10-.1,C.navy],['2. STAY INSIDE',A.stay10-.1,C.navy],['3. WAIT',A.wait10-.15,C.navy],['PLENTY OF AIR',A.plenty10-.1,G]].forEach(([s,s0,c],i)=>inAt(t,s0,p=>scaled(280,770+i*140,p,()=>label(0,0,s,{size:50,col:c,fg:'#fff'}))));
  headline(t,'STUCK IN A LIFT?',a+.05,{y:280,col:G,fg:'#fff',size:108});}
