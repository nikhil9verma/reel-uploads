// ---------- reel 17: how Fogg beat Axe (generic cans, names as text, no logos) ----------
const F={axe:'#111827',axeL:'#F59E0B',fog:'#1D4ED8',fogL:'#93C5FD',gas:'#9CA3AF',liq:'#38BDF8'};
function can(x,y,s,{col=F.axe,acc=F.axeL,txt='',xray=0,liq=.6,t=0,press=0}={}){ctx.save();ctx.translate(x,y+press*s*.03);const w=s*.34,h=s;
  ctx.fillStyle='#CBD5E1';rr(-w*.42,-h*.62,w*.84,h*.14,w*.2);ctx.fill();ctx.fillStyle='#64748B';ctx.fillRect(-w*.08,-h*.68,w*.16,h*.07);
  ctx.fillStyle=col;rr(-w/2,-h*.5,w,h,w*.18);ctx.fill();
  if(xray){ctx.save();ctx.globalAlpha=xray;ctx.fillStyle='rgba(255,255,255,.12)';rr(-w*.42,-h*.44,w*.84,h*.88,w*.12);ctx.fill();
    const top=-h*.44+h*.88*(1-liq);ctx.fillStyle=F.liq;rr(-w*.42,top,w*.84,h*.44-top,w*.1);ctx.fill();
    for(let i=0;i<14;i++){const gx=-w*.34+((i*37)%10)/10*w*.68+Math.sin(t*3+i)*6,gy=-h*.42+((i*53)%10)/10*(top+h*.42-12);ctx.fillStyle=F.gas;ctx.beginPath();ctx.arc(gx,gy,w*.035,0,7);ctx.fill();}
    ctx.strokeStyle='#E5E7EB';ctx.lineWidth=w*.03;ctx.beginPath();ctx.moveTo(0,-h*.6);ctx.lineTo(0,h*.4);ctx.stroke();ctx.restore();}
  ctx.fillStyle=acc;ctx.fillRect(-w/2,-h*.12,w,h*.08);
  if(txt&&!xray){ctx.fillStyle='#fff';ctx.font=`${s*.11}px Anton`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(txt,0,h*.12);}ctx.restore();}
function bottle(x,y,s,{col=F.fog,acc=F.fogL,txt='',liq=1}={}){ctx.save();ctx.translate(x,y);const w=s*.42,h=s*.8;
  ctx.fillStyle='#E5E7EB';ctx.fillRect(-w*.12,-h*.72,w*.24,h*.14);ctx.fillRect(-w*.12,-h*.72,w*.42,h*.05);ctx.fillStyle='#94A3B8';ctx.fillRect(-w*.2,-h*.6,w*.4,h*.1);
  ctx.fillStyle=col;rr(-w/2,-h*.5,w,h,w*.2);ctx.fill();ctx.fillStyle='rgba(255,255,255,.18)';const top=-h*.44+h*.88*(1-liq);rr(-w*.4,top,w*.8,h*.44-top,w*.14);ctx.fill();
  ctx.fillStyle=acc;ctx.fillRect(-w/2,-h*.05,w,h*.06);
  if(txt){ctx.fillStyle='#fff';ctx.font=`${s*.12}px Anton`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(txt,0,h*.2);}ctx.restore();}
function mist(x,y,dir,p,t,{gas=1,n=26,len=420}={}){if(p<=0)return;ctx.save();for(let i=0;i<n;i++){const f=((t*1.6+i/n)%1),d=f*len*Math.min(1,p*2),sp=(Math.sin(i*12.9)*.5)*f*160;
  const isGas=gas&&i%2==0;ctx.globalAlpha=(1-f)*.9;ctx.fillStyle=isGas?F.gas:F.liq;ctx.beginPath();ctx.arc(x+dir*d,y+sp,isGas?9:7,0,7);ctx.fill();}ctx.restore();}
function buildScenes(){A={};
  A.two=at('two');A.gas=at('gas.');A.axe=at('Axe');A.budgets=at('budgets.');A.complaint=at('complaint.');A.fast=at('fast.');
  A.normal=at('normal');A.pushes=at('pushes');A.press=at('press,');A.y2011=at('2011,');A.patel=at('Patel');A.nogas=at('No',1);A.just=at('just',1);
  A.longer=at('longer.');A.eight=at('eight');A.same=at('Same');A.more=at('more');A.twist=at('twist.');A.overtook=at('overtook');
  A.kya=at('Kya');A.fogg2=at('Fogg',3);A.bigger=at('bigger');A.fixing=at('fixing');A.paying=at('Paying');
  buildFromLines([sHook,sAxe,sComplaint,sHow,sLaunch,sSprays,sValue,sTwist,sLine,sPayoff],[1,0,0,0,0,0,0,1,0,1]);}
function sHook(t,a,b){studio(t,{zoom:lerp(1.12,1.03,eIO(prog(t,a,b-a)))});photoHost(t,{x:790,y:770,sc:1.0,poses:[[0,'point']],exprs:[[0,'excited'],[A.gas,'surprised']]});
  inAt(t,.15,p=>scaled(170,940,p,()=>{can(0,0,460,{});label(0,300,'GLOBAL',{size:40,col:F.axeL,fg:C.navy});}));inAt(t,.45,p=>scaled(400,1000,p,()=>{bottle(0,0,380,{});label(0,240,'INDIAN',{size:40,col:'#fff',fg:F.fog});}));
  if(t<A.gas-.25)headline(t,'TWO WORDS',.05,{y:260,size:110,col:C.navy});else{headline(t,'"NO GAS"',A.gas-.25,{y:260,size:120,col:C.red});}dust(t);}
function sAxe(t,a,b){bgDark();for(let i=0;i<2;i++){ctx.save();ctx.globalAlpha=.22;ctx.fillStyle=F.axeL;ctx.beginPath();const sx=i?980:100,sw=Math.sin(t*1.5+i*2)*120;ctx.moveTo(sx,380);ctx.lineTo(540+sw-160,1300);ctx.lineTo(540+sw+160,1300);ctx.fill();ctx.restore();}
  scaled(540,960,1+.03*Math.sin(t*3),()=>can(0,0,640,{txt:'AXE'}));
  inAt(t,A.axe+.4,p=>label(250,640,'FLASHY ADS',{size:50,col:F.axeL,fg:C.navy,a:clamp(p)}));inAt(t,A.budgets-.3,p=>label(830,1260,'BIG BUDGETS',{size:50,col:'#fff',fg:C.navy,a:clamp(p)}));
  headline(t,'THE KING OF DEO',a+.05,{y:300,col:F.axeL,fg:C.navy,size:104});}
function sComplaint(t,a,b){bgStudio('#FEF3C7','#FCD34D');const q=prog(t,A.fast-1.2,1.4);
  ctx.save();ctx.translate(540,980);can(0,0,640,{xray:1,liq:lerp(.85,.03,eIO(q)),t});ctx.restore();
  if(q>0&&q<1)mist(560,560,1,1,t,{gas:0,n:14,len:300});
  inAt(t,A.fast-.1,p=>{shake(t,A.fast-.1,.4,8);label(540,1340,'EMPTY ALREADY?!',{size:64,col:C.red,a:clamp(p)});});
  headline(t,'ONE REAL COMPLAINT',a+.05,{y:300,col:C.red,size:96});}
function sHow(t,a,b){bgDark();const pr=t>A.press-.2?.5+.5*Math.sin(t*10):0;can(540,1000,700,{xray:1,liq:.5,t,press:pr});
  inAt(t,A.pushes-.3,p=>{label(800,700,'GAS',{size:56,col:F.gas,fg:C.navy,a:clamp(p)});label(800,1180,'LIQUID',{size:56,col:F.liq,fg:C.navy,a:clamp(p)});
    ctx.save();ctx.globalAlpha=clamp(p);ctx.fillStyle='#fff';const yy=780+((t*120)%120);ctx.beginPath();ctx.moveTo(540,yy+40);ctx.lineTo(510,yy);ctx.lineTo(570,yy);ctx.fill();ctx.restore();});
  if(t>A.press-.2){mist(560,620,1,1,t);label(860,520,'GAS OUT TOO',{size:52,col:C.red,a:clamp(prog(t,A.press,.3))});}
  headline(t,'HOW A SPRAY WORKS',a+.05,{y:300,col:'#0EA5E9',fg:'#fff',size:96});}
function sLaunch(t,a,b){bgStudio('#DBEAFE','#93C5FD');inAt(t,a+.1,p=>label(540,560,'2011',{size:80,col:C.navy,a:clamp(p)}));
  inAt(t,A.patel-.2,p=>label(540,680,'DARSHAN PATEL',{size:52,col:'#fff',fg:C.navy,a:clamp(p)}));
  inAt(t,A.patel+.3,p=>scaled(540,1080,p,()=>bottle(0,0,560,{txt:'FOGG'})));
  inAt(t,A.nogas-.2,p=>{ctx.save();ctx.translate(800,960);ctx.rotate(-.2);label(0,0,'NO GAS',{size:70,col:C.red,a:clamp(p)});ctx.restore();});
  if(t>A.just)mist(600,820,1,1,t,{gas:0,n:18,len:300});
  headline(t,'ENTER FOGG',a+.05,{y:300,col:F.fog,fg:'#fff',size:116});}
function sSprays(t,a,b){bgDark();const q=prog(t,A.eight-.6,1.5);bottle(300,980,520,{txt:'FOGG',liq:lerp(1,.75,q)});if(q>0&&q<1)mist(330,770,1,1,t,{gas:0,n:20,len:380});
  counter(740,1000,0,800,t,A.eight-.6,1.5,v=>Math.round(v)+'',150,C.gold,{stroke:'#0B0D1E'});inAt(t,A.eight,p=>label(740,1130,'SPRAYS',{size:56,col:'#fff',fg:C.navy,a:clamp(p)}));
  note(540,1360,"Fogg's own claim, per bottle",{size:28,col:'rgba(255,255,255,.75)'});headline(t,'LASTS MUCH LONGER',a+.05,{y:300,col:C.gold,size:100});}
function sValue(t,a,b){bgStudio('#E0F2FE','#7DD3FC');const base=1300;
  [[290,'GAS CAN',.32,F.axe],[790,'NO-GAS BOTTLE',1,F.fog]].forEach(([x,n,h,c],i)=>{const q=eOut(prog(t,A.more-.5+i*.2,.9));ctx.fillStyle=c;rr(x-110,base-640*h*q,220,640*h*q,16);ctx.fill();label(x,base+60,n,{size:42,col:'#fff',fg:C.navy});});
  label(540,520,'SAME PRICE',{size:58,col:C.navy,a:clamp(prog(t,a+.1,.3))});note(540,1420,'Illustration, not exact data',{size:26});
  headline(t,'MORE SPRAYS',a+.05,{y:300,col:'#16A34A',fg:'#fff',size:116});}
function sTwist(t,a,b){studio(t,{zoom:1.05,dim:.1});photoHost(t,{x:790,y:770,sc:1.0,enter:a,poses:[[a,'point'],[A.overtook,'explain']],exprs:[[a,'suspicious'],[A.overtook,'excited']]});
  const q=eIO(prog(t,A.overtook-.3,1));ctx.save();
  const P=[[290,lerp(820,1060,q),'AXE',F.axe,lerp(1,2,q)],[290,lerp(1060,820,q),'FOGG',F.fog,lerp(2,1,q)]];
  P.forEach(([x,y,n,c,r])=>{ctx.fillStyle=c;rr(x-170,y-80,340,160,24);ctx.fill();ctx.fillStyle='#fff';ctx.font='64px Anton';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('#'+Math.round(r)+' '+n,x,y);});ctx.restore();
  note(290,1200,'~2013, Times of India',{size:26,col:'rgba(255,255,255,.85)'});headline(t,'THE TWIST',a+.05,{y:290,col:C.red,size:110});}
function sLine(t,a,b){bgStudio('#FFEDD5','#FDBA74');inAt(t,A.kya-.15,p=>bubble(400,720,620,170,'KYA CHAL RAHA HAI?',{size:60,a:clamp(p)}));
  inAt(t,A.fogg2-.15,p=>{shake(t,A.fogg2-.15,.3,6);bubble(640,1080,660,190,'FOGG CHAL RAHA HAI!',{size:66,col:F.fog,fg:'#fff',tail:-1,a:clamp(p)});});
  headline(t,'THE LINE EVERYONE KNOWS',a+.05,{y:300,col:C.orange,fg:'#fff',size:86});}
function sPayoff(t,a,b){studio(t,{zoom:lerp(1.03,1.1,eIO(prog(t,a,b-a)))});photoHost(t,{x:790,y:760,sc:1.05,enter:a,poses:[[a,'explain'],[A.paying-.4,'explainWide']],exprs:[[a,'happy'],[A.paying-.4,'excited']]});
  inAt(t,A.fixing-.2,p=>scaled(270,960,p,()=>{can(0,0,480,{xray:1,liq:.4,t});}));inAt(t,A.paying-.1,p=>cross(270,800,80,p));
  if(t<A.paying-.3)headline(t,'FIX WHAT BUYERS HATE',A.fixing-.3,{y:270,size:88,col:C.navy});else headline(t,'STOP PAYING FOR GAS',A.paying-.3,{y:270,size:92,col:C.red});dust(t,'rgba(255,220,140,.7)',40);}
