// ---------- reel 57: the dripping geyser pipe (storage geyser: element, thermostat 50-60 C, stuck thermostat, expansion/pressure, thermal cut-out, pressure relief valve; twist: a few drops while heating is normal, never block it) ----------
const K={tank:'#F8FAFC',water:'#38BDF8',hot:'#EF4444',brass:'#D4A017',pipe:'#94A3B8'};
const aw=(w,li,last=0)=>{let r=null;for(const x of WORDS)if(x[3]===li&&norm(x[0])===norm(w)){r=x[1];if(!last)return r;}if(r!==null)return r;console.error('anchor missing',w,li);return LS(li);};
function tempCol(h){const a=[56,189,248],b=[239,68,68];return `rgb(${a.map((v,i)=>Math.round(lerp(v,b[i],h))).join(',')})`;}
function drop(x,y,r,a=1){ctx.save();ctx.globalAlpha=a;ctx.fillStyle=K.water;ctx.beginPath();ctx.moveTo(x,y-r*1.6);ctx.quadraticCurveTo(x+r,y-r*.2,x+r,y+r*.2);ctx.arc(x,y+r*.2,r,0,Math.PI);ctx.quadraticCurveTo(x-r,y-r*.2,x,y-r*1.6);ctx.fill();ctx.restore();}
function drips(x,y,t,n=1,len=260){for(let k=0;k<n;k++){const ph=(t*1.2+k/n)%1;drop(x,y+ph*len,14,1-ph*.6);}}
// geyser on wall: cutaway shows water/element; heat 0..1
function geyser(x,y,s,t,{cut=0,heat=0,element=0,valve=1,dripN=0,blocked=0,shakeAmp=0}={}){ctx.save();ctx.translate(x,y);ctx.scale(s,s);if(shakeAmp)ctx.translate((rand(t*91)-.5)*shakeAmp,(rand(t*57)-.5)*shakeAmp);
  ctx.fillStyle='rgba(0,0,0,.12)';rr(-190,-290,400,600,180);ctx.fill();ctx.fillStyle=K.tank;rr(-200,-300,400,600,180);ctx.fill();ctx.strokeStyle='#CBD5E1';ctx.lineWidth=6;ctx.stroke();
  if(cut>0){ctx.save();ctx.globalAlpha=cut;ctx.fillStyle=tempCol(heat);rr(-160,-250,320,500,150);ctx.fill();
    for(let i=0;i<8;i++){ctx.fillStyle='rgba(255,255,255,.35)';ctx.beginPath();ctx.arc(-110+rand(i)*220,200-((t*60*(.4+heat)+i*70)%420),8+rand(i+3)*8,0,7);ctx.fill();}
    if(element>0){ctx.strokeStyle=`rgb(${Math.round(lerp(120,255,element))},${Math.round(lerp(120,90,element))},60)`;ctx.lineWidth=16;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-90,230);for(let k=0;k<6;k++){ctx.lineTo(-90+(k%2)*180,170-k*60);}ctx.stroke();}
    ctx.restore();}
  ctx.fillStyle='#334155';ctx.beginPath();ctx.arc(0,-200,0,0,7);ctx.fill();ctx.fillStyle='#22C55E';ctx.beginPath();ctx.arc(120,-210,14,0,7);ctx.fill();
  ctx.fillStyle=K.pipe;ctx.fillRect(-90,290,36,200);ctx.fillRect(54,290,36,200);
  if(valve){ctx.fillStyle=K.brass;rr(-130,400,120,60,12);ctx.fill();ctx.fillRect(-150,440,40,90);}
  if(blocked){ctx.fillStyle='#475569';rr(-165,520,70,40,8);ctx.fill();}
  ctx.restore();if(dripN&&!blocked)drips(x+(-130)*s,y+540*s,t,dripN,200*s);}
function gauge(x,y,r,v,col=C.red){ctx.save();ctx.translate(x,y);ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fill();ctx.strokeStyle=C.navy;ctx.lineWidth=r*.08;ctx.stroke();
  ctx.strokeStyle=col;ctx.lineWidth=r*.12;ctx.beginPath();ctx.arc(0,0,r*.78,Math.PI*.25+Math.PI*1.1,Math.PI*2.25);ctx.stroke();const ang=Math.PI*.75+v*Math.PI*1.5;
  ctx.strokeStyle=C.navy;ctx.lineWidth=r*.08;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(ang)*r*.7,Math.sin(ang)*r*.7);ctx.stroke();ctx.restore();}
function thermo(x,y,h,v){ctx.save();ctx.fillStyle='#fff';rr(x-30,y-h,60,h,30);ctx.fill();ctx.beginPath();ctx.arc(x,y,48,0,7);ctx.fill();ctx.fillStyle=tempCol(v);ctx.beginPath();ctx.arc(x,y,36,0,7);ctx.fill();rr(x-16,y-v*(h-40)-20,32,v*(h-40)+20,16);ctx.fill();ctx.restore();}
function buildScenes(){A={};
  A.pipe0=aw('pipe',0);A.drip0=aw('dripping?',0);A.block0=aw('block',0);A.bomb0=aw('bomb.',0);
  A.winter1=aw('winter,',1);A.inside1=aw('inside',1);
  A.cold2=aw('cold',2);A.tank2=aw('tank,',2);A.elem2=aw('element',2);A.rod2=aw('rod.',2);
  A.thermo3=aw('thermostat',3);A.set3=aw('set,',3);A.fifty3=aw('fifty',3);
  A.stuck4=aw('stuck?',4);
  A.heat5=aw('heating,',5);A.exp5=aw('expands,',5);A.press5=aw('pressure',5);
  A.one6=aw('one:',6);A.cut6=aw('cut-out',6);A.hot6=aw('hot.',6);
  A.two7=aw('two:',7);A.valve7=aw('valve.',7);A.opens7=aw('opens',7);
  A.twist=aw('twist.',8);A.drops8=aw('drops',8);A.normal8=aw('normal.',8);A.job8=aw('job.',8);
  A.danger9=aw('danger',9);A.block9=aw('block',9);A.drip9=aw('drip.',9);
  A.never10=aw('never',10);A.tech10=aw('technician.',10);A.net10=aw('net.',10);
  buildFromLines([sHook,sWinter,sInside,sThermo,sStuck,sPressure,sCutout,sValve,sTwist,sDanger,sPayoff],[1,0,0,0,0,0,0,0,1,0,1]);}
function sHook(t,a,b){bgStudio('#E2E8F0','#CBD5E1');const bl=t>A.block0;geyser(270,760,.8,t,{dripN:bl?0:2,blocked:bl,shakeAmp:t>A.bomb0-.2?10:0});
  photoHost(t,{x:820,y:800,sc:.8,poses:[[0,'point'],[A.bomb0-.2,'shock']],exprs:[[0,'suspicious'],[A.bomb0-.2,'surprised']]});
  inAt(t,A.drip0-.1,p=>scaled(280,1290,p,()=>label(0,0,'DRIP... DRIP...',{size:44,col:K.water,fg:C.navy})));
  inAt(t,A.bomb0-.2,p=>scaled(280,560,p,()=>label(0,0,'PRESSURE BOMB!',{size:52,col:C.red,fg:'#fff'})));
  headline(t,"DON'T BLOCK THIS PIPE",.05,{y:280,size:86,col:C.red,fg:'#fff'});}
function sWinter(t,a,b){bgStudio('#DBEAFE','#BFDBFE');for(let i=0;i<40;i++){const x=(rand(i)*W+t*30)%W,y=(rand(i+4)*H+t*90*(0.5+rand(i+2)))%H;ctx.fillStyle='rgba(255,255,255,.9)';ctx.beginPath();ctx.arc(x,y,4+rand(i)*6,0,7);ctx.fill();}
  geyser(540,780,.95,t,{});inAt(t,A.inside1-.3,p=>scaled(860,600,p,()=>bigText(0,0,'?',180,C.red,{stroke:'#fff'})));
  inAt(t,A.winter1-.1,p=>scaled(540,1400,p,()=>label(0,0,'GEYSER SEASON',{size:52,col:C.navy,fg:'#fff'})));
  headline(t,"WHAT'S INSIDE?",a+.05,{y:300,col:C.blue,fg:'#fff',size:116});}
function sInside(t,a,b){bgDark();const el=clamp(prog(t,A.elem2-.1,.8));geyser(400,860,1.0,t,{cut:clamp(prog(t,a,.6)),heat:el*.3,element:el});
  inAt(t,A.cold2-.1,p=>scaled(820,600,p,()=>label(0,0,'COLD WATER IN',{size:40,col:K.water,fg:C.navy})));
  inAt(t,A.tank2-.1,p=>scaled(820,760,p,()=>label(0,0,'SEALED TANK',{size:40,col:'#fff',fg:C.navy})));
  inAt(t,A.rod2-.2,p=>scaled(820,1000,p,()=>label(0,0,'= IMMERSION ROD',{size:40,col:C.orange,fg:'#fff'})));
  inAt(t,A.elem2-.1,p=>scaled(820,920,p,()=>label(0,0,'HEATING ELEMENT',{size:40,col:C.orange,fg:'#fff'})));
  headline(t,'CUTAWAY VIEW',a+.05,{y:300,col:'#fff',fg:C.navy,size:116});}
function sThermo(t,a,b){bgStudio('#FEF3C7','#FDE68A');const v=lerp(.15,.55,clamp(prog(t,A.thermo3,1.5)));thermo(300,1150,600,v);
  inAt(t,A.fifty3-.2,p=>scaled(700,720,p,()=>bigText(0,0,'50–60°C',110,C.red,{stroke:'#fff'})));
  inAt(t,A.set3-.2,p=>{scaled(700,1000,p,()=>{ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(0,0,110,0,7);ctx.fill();ctx.strokeStyle=C.navy;ctx.lineWidth=8;ctx.stroke();ctx.rotate(-.8+p*1.2);ctx.fillStyle=C.navy;rr(-10,-95,20,70,8);ctx.fill();});});
  inAt(t,A.set3,p=>scaled(700,1210,p,()=>label(0,0,'POWER OFF',{size:46,col:C.navy,fg:'#fff'})));
  headline(t,'THE THERMOSTAT',a+.05,{y:300,col:C.navy,fg:'#fff',size:110});}
function sStuck(t,a,b){bgDark();ctx.save();ctx.translate(540,900);ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(0,0,200,0,7);ctx.fill();ctx.strokeStyle=C.red;ctx.lineWidth=14;ctx.stroke();ctx.rotate(.4+Math.sin(t*30)*.03);ctx.fillStyle=C.navy;rr(-16,-170,32,120,10);ctx.fill();ctx.restore();
  inAt(t,A.stuck4-.2,p=>scaled(540,1250,p,()=>label(0,0,'STUCK ON!',{size:80,col:C.red,fg:'#fff'})));
  headline(t,'WHAT IF...',a+.05,{y:300,col:C.red,fg:'#fff',size:130});}
function sPressure(t,a,b){bgDark();const h=clamp(prog(t,a,b-a));geyser(360,860,.95,t,{cut:1,heat:.4+h*.6,element:1,shakeAmp:h*8});
  inAt(t,A.exp5-.1,p=>{ctx.save();ctx.strokeStyle='rgba(255,255,255,.8)';ctx.lineWidth=8;[[-1,0],[1,0],[0,-1]].forEach(([dx,dy])=>{ctx.beginPath();ctx.moveTo(360+dx*220,860+dy*320);ctx.lineTo(360+dx*(220+60*p),860+dy*(320+60*p));ctx.stroke();});ctx.restore();
    scaled(830,620,p,()=>label(0,0,'WATER EXPANDS',{size:40,col:'#fff',fg:C.navy}));});
  inAt(t,A.press5-.2,p=>{gauge(830,900,130*p,lerp(.2,.97,h));scaled(830,1110,p,()=>label(0,0,'PRESSURE ↑',{size:52,col:C.red,fg:'#fff'}));});
  headline(t,'PRESSURE RISING',a+.05,{y:300,col:C.red,fg:'#fff',size:110});}
function sCutout(t,a,b){bgStudio('#DCFCE7','#BBF7D0');const off=t>A.cut6+.2;ctx.save();ctx.translate(540,880);ctx.fillStyle='#fff';rr(-260,-200,520,400,30);ctx.fill();ctx.strokeStyle=C.navy;ctx.lineWidth=8;ctx.stroke();
  ctx.fillStyle=off?'#94A3B8':'#FACC15';ctx.beginPath();ctx.moveTo(20,-150);ctx.lineTo(-80,20);ctx.lineTo(0,20);ctx.lineTo(-30,150);ctx.lineTo(90,-30);ctx.lineTo(10,-30);ctx.closePath();ctx.fill();ctx.restore();if(off)cross(540,880,170,clamp(prog(t,A.cut6+.2,.4)));
  inAt(t,A.one6-.1,p=>scaled(540,560,p,()=>label(0,0,'BACKUP #1',{size:60,col:'#16A34A',fg:'#fff'})));
  inAt(t,A.hot6-.2,p=>scaled(540,1240,p,()=>label(0,0,'TOO HOT? POWER CUT',{size:46,col:C.navy,fg:'#fff'})));
  headline(t,'THERMAL CUT-OUT',a+.05,{y:300,col:'#16A34A',fg:'#fff',size:106});}
function sValve(t,a,b){bgStudio('#E0F2FE','#BAE6FD');const o=clamp(prog(t,A.opens7-.1,.4));
  ctx.save();ctx.translate(480,880);ctx.scale(1.6,1.6);ctx.fillStyle=K.pipe;ctx.fillRect(-200,-30,170,60);ctx.fillStyle=K.brass;rr(-40,-70,160,140,18);ctx.fill();ctx.fillRect(10,60,60,140);
  ctx.fillStyle='#78350F';rr(-10,-120-o*30,100,50,10);ctx.fill();ctx.restore();
  if(o>0){for(let k=0;k*0.08<o;k++){const ph=(t*2+k*.17)%1;drop(560+Math.sin(k)*10,1230+ph*180,16,1-ph);}}
  inAt(t,A.two7-.1,p=>scaled(540,560,p,()=>label(0,0,'BACKUP #2',{size:60,col:C.blue,fg:'#fff'})));
  inAt(t,A.opens7-.1,p=>scaled(820,1150,p,()=>label(0,0,'OPENS',{size:52,col:C.navy,fg:'#fff'})));
  headline(t,'PRESSURE RELIEF VALVE',a+.05,{y:300,col:C.blue,fg:'#fff',size:84});}
function sTwist(t,a,b){studio(t,{zoom:1.05,dim:.15});photoHost(t,{x:820,y:780,sc:1.0,enter:a,poses:[[a,'point'],[A.job8-.3,'explain']],exprs:[[a,'suspicious'],[A.job8,'happy']]});
  geyser(280,760,.6,t,{dripN:t>A.drops8-.2?2:0});
  inAt(t,A.normal8-.2,p=>{scaled(290,1180,p,()=>label(0,0,'FEW DROPS = NORMAL',{size:40,col:'#16A34A',fg:'#fff'}));});
  inAt(t,A.job8-.1,p=>{tick(470,560,50,p);});
  headline(t,'THE TWIST',a+.05,{y:280,col:C.red,fg:'#fff',size:110});}
function sDanger(t,a,b){bgDark();const bl=t>A.block9;geyser(540,760,.85,t,{blocked:bl,dripN:bl?0:2,shakeAmp:bl?6:0});
  inAt(t,A.block9-.1,p=>{cross(560,1250,45,p);scaled(540,1390,p,()=>label(0,0,'CAPPED = NO ESCAPE',{size:46,col:C.red,fg:'#fff'}));});
  headline(t,'THE REAL DANGER',a+.05,{y:300,col:C.red,fg:'#fff',size:106});}
function sPayoff(t,a,b){bgStudio('#E2E8F0','#CBD5E1');geyser(270,760,.8,t,{dripN:2});
  photoHost(t,{x:820,y:800,sc:1.0,enter:a,poses:[[a,'explain'],[A.net10-.4,'point']],exprs:[[a,'serious'],[A.net10,'happy']]});
  inAt(t,A.never10-.1,p=>scaled(280,560,p,()=>label(0,0,'NEVER PLUG IT',{size:46,col:C.red,fg:'#fff'})));
  inAt(t,A.tech10-.3,p=>scaled(280,1250,p,()=>label(0,0,'NONSTOP LEAK? CALL A PRO',{size:34,col:C.navy,fg:'#fff'})));
  headline(t,'YOUR SAFETY NET',a+.05,{y:280,col:'#16A34A',fg:'#fff',size:106});}
