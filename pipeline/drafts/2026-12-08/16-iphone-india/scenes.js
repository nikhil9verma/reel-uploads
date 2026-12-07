// ---------- reel 16: why Apple makes iPhones in India ----------
const I={sa:'#FF9933',gr:'#138808',cn:'#DE2910',us:'#3C3B6E'};
function iph(x,y,s,{tag='',glow=0,col='#1F2937'}={}){ctx.save();ctx.translate(x,y);if(glow){ctx.shadowColor=I.sa;ctx.shadowBlur=50*glow;}ctx.fillStyle=col;rr(-s*.26,-s*.5,s*.52,s,s*.08);ctx.fill();ctx.shadowBlur=0;
  ctx.fillStyle='#374151';rr(-s*.2,-s*.44,s*.16,s*.16,s*.04);ctx.fill();ctx.fillStyle='#9CA3AF';ctx.beginPath();ctx.arc(-s*.15,-s*.39,s*.035,0,7);ctx.arc(-s*.09,-s*.33,s*.035,0,7);ctx.fill();
  if(tag){ctx.fillStyle='#E5E7EB';ctx.font=`${s*.06}px Mont`;ctx.textAlign='center';ctx.fillText(tag,0,s*.36);}ctx.restore();}
function flag(x,y,w,c){ctx.save();const h=w*.62;if(c=='IN'){[I.sa,'#fff',I.gr].forEach((k,i)=>{ctx.fillStyle=k;ctx.fillRect(x-w/2,y-h/2+i*h/3,w,h/3);});ctx.strokeStyle='#000080';ctx.lineWidth=w*.02;ctx.beginPath();ctx.arc(x,y,h*.13,0,7);ctx.stroke();}
  else if(c=='CN'){ctx.fillStyle=I.cn;ctx.fillRect(x-w/2,y-h/2,w,h);ctx.fillStyle='#FFDE00';ctx.font=`${h*.4}px Anton`;ctx.fillText('★',x-w*.38,y-h*.05);}
  else if(c=='US'){for(let i=0;i<7;i++){ctx.fillStyle=i%2?'#fff':'#B22234';ctx.fillRect(x-w/2,y-h/2+i*h/7,w,h/7);}ctx.fillStyle=I.us;ctx.fillRect(x-w/2,y-h/2,w*.4,h*.55);}
  else if(c=='TW'){ctx.fillStyle='#FE0000';ctx.fillRect(x-w/2,y-h/2,w,h);ctx.fillStyle='#000095';ctx.fillRect(x-w/2,y-h/2,w/2,h/2);}ctx.restore();}
function factory(x,y,s,col='#64748B',smoke=0,t=0){ctx.save();ctx.translate(x,y);ctx.fillStyle=col;ctx.fillRect(-s*.5,-s*.4,s,s*.4);ctx.beginPath();ctx.moveTo(-s*.5,-s*.4);for(let i=0;i<3;i++){ctx.lineTo(-s*.5+i*s/3,-s*.65);ctx.lineTo(-s*.5+(i+1)*s/3,-s*.4);}ctx.fill();
  ctx.fillRect(s*.28,-s*.9,s*.1,s*.5);ctx.fillStyle='#FDE68A';for(let i=0;i<4;i++)ctx.fillRect(-s*.42+i*s*.22,-s*.28,s*.12,s*.1);
  if(smoke)for(let i=0;i<3;i++){ctx.globalAlpha=.4*smoke;ctx.fillStyle='#CBD5E1';ctx.beginPath();ctx.arc(s*.33+Math.sin(t+i)*10,-s*.95-((t*40+i*30)%90),s*.08,0,7);ctx.fill();}ctx.restore();}
function buildScenes(){A={};
  A.four=at('four');A.india=at('India.');A.none=at('none.');A.china=at('China.');A.broke=at('broke.');A.covid=at('Covid');A.tariffs=at('tariffs');A.lesson=at('lesson.');A.failure=at('failure.');
  A.turned=at('turned');A.foxconn=at('Foxconn');A.tata=at('Tata');A.chip=at('chip');A.taiwan=at('Taiwan.');A.assembly=at('assembly,');A.quarter=at('quarter');
  A.twist=at('twist.');A.america=at('America');A.buying=at('buying');A.ten=at('ten');A.designed=at('Designed');A.assembled=at('Assembled');
  buildFromLines([sHook,sChina,sBroke,sLesson,sMove,sParts,sQuarter,sTwist,sSales,sPayoff],[1,0,0,0,0,0,0,1,0,1]);}
function sHook(t,a,b){studio(t,{zoom:lerp(1.12,1.03,eIO(prog(t,a,b-a)))});photoHost(t,{x:790,y:770,sc:1.0,poses:[[0,'point']],exprs:[[0,'excited'],[A.none,'surprised']]});
  for(let i=0;i<4;i++)inAt(t,.1+i*.12,p=>scaled(170+(i%2)*190,700+Math.floor(i/2)*330,p,()=>{iph(0,0,260,{glow:i==0?1:0,col:i==0?'#1F2937':'#6B7280'});if(i==0)flag(0,40,90,'IN');}));
  headline(t,'1 IN 4 IPHONES',.05,{y:260,size:104,col:I.sa});dust(t);}
function sChina(t,a,b){bgStudio('#FEE2E2','#FCA5A5');factory(540,1000,520,'#7F1D1D',1,t);flag(540,600,220,'CN');
  for(let i=0;i<6;i++){const q=prog(t,a+.3+i*.2,1.2);if(q>0&&q<1)iph(lerp(540,i%2?1000:80,q),lerp(980,1300,q),120);}
  headline(t,'MADE IN CHINA',a+.05,{y:300,col:I.cn,size:110});}
function sBroke(t,a,b){bgDark();factory(540,960,440,'#475569',0,t);
  inAt(t,A.covid-.2,p=>{ctx.save();ctx.globalAlpha=clamp(p)*.85;ctx.strokeStyle=C.red;ctx.lineWidth=16;ctx.beginPath();ctx.moveTo(300,680);ctx.lineTo(780,1000);ctx.moveTo(780,680);ctx.lineTo(300,1000);ctx.stroke();ctx.restore();label(540,1100,'2022 LOCKDOWNS',{size:52,col:C.red,a:clamp(p)});});
  inAt(t,A.tariffs-.2,p=>{label(540,1230,'US TARIFFS ↑',{size:56,col:C.gold,fg:C.navy,a:clamp(p)});});
  headline(t,'TWO THINGS BROKE',a+.05,{y:300,col:C.red,size:104});}
function sLesson(t,a,b){bgStudio('#E5E7EB','#9CA3AF');ctx.save();ctx.translate(540,1000);for(let i=0;i<5;i++){ctx.fillStyle=i==2?C.red:'#475569';rr(-280+i*120,-40,90,80,14);ctx.fill();}ctx.restore();
  ctx.save();ctx.strokeStyle=C.navy;ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(180,1000);ctx.lineTo(900,1000);ctx.stroke();ctx.restore();
  inAt(t,A.failure-.4,p=>{shake(t,A.failure-.4,.5,10);cross(540,860,60,p);label(540,1200,'ONE POINT OF FAILURE',{size:52,col:C.red,a:clamp(p)});});
  headline(t,'THE LESSON',a+.05,{y:300,size:110});}
function sMove(t,a,b){bgStudio('#FFEDD5','#FDBA74');flag(540,600,240,'IN');
  inAt(t,A.foxconn-.2,p=>scaled(290,1050,p,()=>{factory(0,0,320,'#1E40AF',1,t);label(0,80,'FOXCONN',{size:44,col:'#1E40AF'});}));
  inAt(t,A.tata-.2,p=>scaled(790,1050,p,()=>{factory(0,0,320,'#0F766E',1,t);label(0,80,'TATA',{size:44,col:'#0F766E'});}));
  headline(t,'ENTER INDIA',a+.05,{y:300,col:I.gr,fg:'#fff',size:110});}
function sParts(t,a,b){bgDark();label(220,680,'TAIWAN',{size:52,col:'#fff',fg:C.navy});inAt(t,A.chip-.3,p=>scaled(220,860,p,()=>{chip(0,0,120,'#38BDF8',1);label(0,120,'CHIP',{size:40,col:'#38BDF8'});}));
  const q=eIO(prog(t,A.assembly-.6,1));chip(lerp(220,700,q),lerp(860,980,q),q>0&&q<1?90:0,'#38BDF8');flag(760,680,150,'IN');
  inAt(t,A.assembly-.3,p=>scaled(760,980,p,()=>iph(0,0,320,{glow:.6})));
  ['ASSEMBLY','TESTING','PACKING'].forEach((s,i)=>inAt(t,A.assembly-.1+i*.45,p=>label(760,1240+i*0,s,{size:46,col:I.sa,a:clamp(p)*(i==Math.min(2,Math.floor((t-A.assembly+.1)/.45))?1:0)})));
  headline(t,'WHAT HAPPENS HERE',a+.05,{y:300,col:'#0EA5E9',fg:'#fff',size:96});}
function sQuarter(t,a,b){bgStudio('#DCFCE7','#86EFAC');const p=eOut(prog(t,A.quarter-.8,1.2));ctx.save();ctx.translate(540,950);ctx.fillStyle='#CBD5E1';ctx.beginPath();ctx.arc(0,0,300,0,7);ctx.fill();
  ctx.fillStyle=I.sa;ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,300,-Math.PI/2,-Math.PI/2+p*Math.PI/2);ctx.fill();ctx.restore();
  counter(540,1360,0,25,t,A.quarter-.8,1.2,v=>'~'+Math.round(v)+'%',120,I.gr,{stroke:'#fff'});note(540,1430,'Share of iPhones made in India, 2025 (Bloomberg)',{size:26});
  headline(t,'A QUARTER',a+.05,{y:300,col:I.gr,fg:'#fff',size:116});}
function sTwist(t,a,b){studio(t,{zoom:1.05,dim:.1});photoHost(t,{x:780,y:770,sc:1.0,enter:a,poses:[[a,'point'],[A.america,'explain']],exprs:[[a,'suspicious'],[A.america,'excited']]});
  inAt(t,A.america-.3,p=>scaled(290,900,p,()=>{flag(0,-120,200,'US');iph(0,120,220,{});flag(0,160,70,'IN');}));
  note(290,1200,'Apple, May 2025',{size:26,col:'rgba(255,255,255,.8)'});headline(t,'THE TWIST',a+.05,{y:290,col:C.red,size:110});}
function sSales(t,a,b){bgDark();for(let i=0;i<20;i++){const q=prog(t,A.buying-.3+i*.08,.5);if(q>0)iph(120+(i%5)*210,560+Math.floor(i/5)*150,110*Math.min(1,q),{});}
  counter(540,1260,0,10,t,A.ten-.6,1,v=>'$'+Math.round(v)+' BILLION',120,C.gold,{stroke:'#0B0D1E'});note(540,1350,"Apple's India sales, FY2026 (Bloomberg)",{size:26,col:'rgba(255,255,255,.75)'});
  headline(t,'INDIA IS BUYING',a+.05,{y:300,col:I.sa,size:110});}
function sPayoff(t,a,b){studio(t,{zoom:lerp(1.03,1.1,eIO(prog(t,a,b-a)))});photoHost(t,{x:780,y:760,sc:1.05,enter:a,poses:[[a,'explain'],[A.assembled-.4,'explainWide']],exprs:[[a,'happy'],[A.assembled-.4,'excited']]});
  inAt(t,a+.1,p=>scaled(290,900,p,()=>{iph(0,0,380,{glow:t>A.assembled?1:0});}));
  if(t<A.assembled-.3)headline(t,'DESIGNED IN CALIFORNIA',A.designed-.3,{y:270,size:84,col:C.navy});else headline(t,'ASSEMBLED IN INDIA',A.assembled-.3,{y:270,size:96,col:I.sa,fg:'#fff'});dust(t,'rgba(255,220,140,.7)',40);}
