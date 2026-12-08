// ---------- reel 19: FASTag has no battery ----------
const K={tag:'#F97316',wave:'#38BDF8',ok:'#22C55E'};
function tagSticker(x,y,s,lit=0){ctx.save();ctx.translate(x,y);ctx.shadowColor=lit?'#FFC83D':'rgba(0,0,0,.3)';ctx.shadowBlur=lit?70*lit:24;ctx.fillStyle='#fff';rr(-s,-s*.55,s*2,s*1.1,s*.12);ctx.fill();ctx.shadowBlur=0;
  ctx.fillStyle=K.tag;rr(-s,-s*.55,s*2,s*.28,s*.12);ctx.fill();ctx.fillRect(-s,-s*.4,s*2,s*.13);ctx.font=`${s*.2}px Anton`;ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('FASTag',0,-s*.4);
  ctx.strokeStyle='#B45309';ctx.lineWidth=s*.035;for(let i=0;i<4;i++){rr(-s*.8+i*s*.07,-s*.12+i*s*.05,s*1.6-i*s*.14,s*.5-i*s*.1,s*.04);ctx.stroke();}
  ctx.fillStyle=lit?'#FFC83D':'#1F2937';ctx.fillRect(-s*.1,s*.03,s*.2,s*.16);ctx.restore();}
function car(x,y,s,col='#2F6BFF'){ctx.save();ctx.translate(x,y);ctx.fillStyle=col;rr(-s,-s*.35,s*2,s*.5,s*.15);ctx.fill();rr(-s*.6,-s*.7,s*1.2,s*.45,s*.15);ctx.fill();
  ctx.fillStyle='#BFE3FF';rr(-s*.5,-s*.62,s*1,s*.3,s*.08);ctx.fill();ctx.fillStyle=K.tag;ctx.fillRect(-s*.08,-s*.6,s*.16,s*.08);
  ctx.fillStyle='#111';ctx.beginPath();ctx.arc(-s*.6,s*.18,s*.22,0,7);ctx.arc(s*.6,s*.18,s*.22,0,7);ctx.fill();ctx.restore();}
function gantry(x,y,w){ctx.save();ctx.fillStyle='#334155';ctx.fillRect(x-w/2,y-40,w,40);ctx.fillRect(x-w/2,y,24,520);ctx.fillRect(x+w/2-24,y,24,520);ctx.fillStyle='#0F172A';rr(x-60,y,120,70,12);ctx.fill();ctx.fillStyle='#38BDF8';ctx.fillRect(x-40,y+50,80,10);ctx.restore();}
function boom(x,y,open){ctx.save();ctx.translate(x,y);ctx.fillStyle='#475569';ctx.fillRect(-25,0,50,140);ctx.rotate(-open*1.35);for(let i=0;i<8;i++){ctx.fillStyle=i%2?'#fff':C.red;ctx.fillRect(10+i*60,-18,60,36);}ctx.restore();}
function arc3(x,y,r,t,col,dir=1){ctx.save();ctx.lineWidth=8;for(let i=0;i<3;i++){const q=(t*1.2+i/3)%1;ctx.strokeStyle=col.replace('A',(1-q).toFixed(2));ctx.beginPath();ctx.arc(x,y,r+q*260,dir>0?.35*Math.PI:-.65*Math.PI,dir>0?.65*Math.PI:-.35*Math.PI);ctx.stroke();}ctx.restore();}
function buildScenes(){A={};
  A.batt=at('battery');A.how=at('how');A.chip=at('chip');A.ant=at('antenna');A.reader=at('reader');A.waves=at('waves');A.wake=at('wake');
  A.flick=at('flickers');A.echo=at('echo');A.boom=at('boom');A.bank=at('bank');A.list=at('list');A.npci=at('npci');A.bank2=at('bank',0,wi('npci'));A.sms=at('sms');
  A.crore=at('crore');A.one=at('one',0,wi('crore'));A.used=at('used');A.forty=at('forty');A.pays=at('pays',0,wi('bounced'));
  buildFromLines([sHook,sSticker,sReader,sWake,sEcho,sTwist,sList,sMoney,sScale,sTime,sPayoff],[1,0,0,0,0,1,0,0,0,0,1]);}
function sHook(t,a,b){studio(t,{zoom:lerp(1.12,1.03,eIO(prog(t,a,b-a)))});photoHost(t,{x:770,y:760,sc:1.05,poses:[[0,'point'],[A.how-.3,'shrug']],exprs:[[0,'surprised'],[A.how,'suspicious']]});
  inAt(t,.15,p=>scaled(300,900,p,()=>{tagSticker(0,0,170);}));
  inAt(t,A.batt-.1,p=>scaled(300,1150,p,()=>{ctx.fillStyle='#1F2937';rr(-90,-45,170,90,14);ctx.fill();ctx.fillRect(80,-18,20,36);cross(0,0,50,1);}));
  headline(t,t<A.how-.3?'NO BATTERY':'SO HOW DOES\nIT PAY?',t<A.how-.3?.05:A.how-.3,{y:270,size:96,col:t<A.how-.3?K.tag:C.navy});dust(t);}
function sSticker(t,a,b){bgStudio('#FFEDD5','#FDBA74');const z=lerp(1,1.6,eOut(prog(t,a,1.2)));scaled(540,920,z,()=>tagSticker(0,0,230));
  inAt(t,A.chip-.1,p=>label(360,1300,'CHIP',{size:60,col:C.navy,a:clamp(p)}));inAt(t,A.ant-.1,p=>label(720,1300,'ANTENNA',{size:60,col:'#B45309',a:clamp(p)}));
  headline(t,'WHAT\'S INSIDE',a+.05,{y:300,col:'#C2410C',size:104});}
function sReader(t,a,b){bgStudio('#E0F2FE','#93C5FD');ctx.fillStyle='#475569';ctx.fillRect(0,1240,W,200);ctx.fillStyle='#fff';for(let i=0;i<8;i++)ctx.fillRect(i*160-((t*300)%160),1335,90,12);
  gantry(540,560,760);const cx=lerp(-200,540,eOut(prog(t,a,1.6)));car(cx,1180,170);
  if(t>A.reader-.2)inAt(t,A.reader-.2,p=>label(540,520,'READER',{size:48,col:C.navy,a:clamp(p)}));
  if(t>A.waves-.3)arc3(540,640,40,t,'rgba(56,189,248,A)',1);headline(t,'RADIO WAVES',a+.05,{y:300,col:'#0369A1',size:104});}
function sWake(t,a,b){bgDark();const e=clamp(prog(t,a+.2,2));for(let i=0;i<5;i++){const q=(t*1.4+i/5)%1;ctx.strokeStyle=`rgba(56,189,248,${1-q})`;ctx.lineWidth=8;ctx.beginPath();ctx.arc(540,920,420-q*330,0,7);ctx.stroke();}
  tagSticker(540,920,200,t>A.wake-.1?clamp(prog(t,A.wake-.1,.4)):0);
  inAt(t,A.wake,p=>label(540,1300,'POWERED BY THE WAVE',{size:56,col:C.gold,fg:C.navy,a:clamp(p)}));
  ctx.fillStyle='rgba(255,200,61,.9)';ctx.fillRect(240,1380,600*e,16);headline(t,'IT WAKES UP',a+.05,{y:300,col:'#0369A1',fg:'#fff',size:110});}
function sEcho(t,a,b){bgDark();gantry(540,520,700);tagSticker(540,1180,140,1);arc3(540,620,30,t,'rgba(56,189,248,A)',1);
  if(t>A.flick-.3){const bits='1 0 1 1 0 1 0 0 1';for(let i=0;i<9;i++){const q=((t-A.flick)*0.7+i*.11)%1;ctx.font='54px Anton';ctx.fillStyle=`rgba(255,200,61,${1-q*.6})`;ctx.textAlign='center';ctx.fillText(bits[i*2],lerp(470,610,rand(i)),lerp(1080,680,q));}}
  inAt(t,A.echo-.2,p=>label(540,1400,'ID RIDES ON THE ECHO',{size:52,col:C.gold,fg:C.navy,a:clamp(p)}));headline(t,'IT REFLECTS',a+.05,{y:300,col:K.tag,fg:'#fff',size:110});}
function sTwist(t,a,b){studio(t,{zoom:1.05,dim:.1});photoHost(t,{x:760,y:770,sc:1.02,enter:a,poses:[[a,'point'],[A.bank-.2,'shrug']],exprs:[[a,'suspicious'],[A.boom,'surprised'],[A.bank,'smirk']]});
  inAt(t,A.boom-.3,p=>scaled(160,1000,p,()=>boom(0,0,clamp(prog(t,A.boom,.6)))));
  inAt(t,A.bank-.1,p=>scaled(330,760,p,()=>bubble(0,0,300,120,'BANK: ...?',{size:50,col:'#FDE68A'})));headline(t,'THE TWIST',a+.05,{y:290,col:C.red,size:110});}
function sList(t,a,b){bgStudio('#F1F5F9','#CBD5E1');paper(540,900,620,700,-.02,0);ctx.font='44px Anton';ctx.textAlign='left';
  const ids=['34161FA8…','34161FB2…','34161C07…','34161D19…','34161E44…','34161F90…'];ids.forEach((s,i)=>{ctx.fillStyle='#1F2937';ctx.fillText(s,300,640+i*95);ctx.fillStyle=C.red;ctx.fillText('BLOCKED',600,640+i*95);});
  const sy=lerp(600,1130,((t-a)*.6)%1);ctx.fillStyle='rgba(34,197,94,.25)';ctx.fillRect(250,sy-40,580,60);
  inAt(t,A.list+.6,p=>scaled(540,1390,p,()=>{label(0,0,'NOT ON LIST → BOOM OPENS',{size:46,col:K.ok});}));
  note(540,1300,'Lane list refreshed about every 10 min (NETC rules)',{size:26});headline(t,'THE BLOCK LIST',a+.05,{y:300,col:C.navy,size:104});}
function sMoney(t,a,b){bgStudio('#DCFCE7','#86EFAC');const pts=[[200,800,'TOLL'],[540,800,'NPCI'],[880,800,'YOUR BANK']];const tt=[a+.1,A.npci-.2,A.bank2-.2];
  pts.forEach((q,i)=>inAt(t,tt[i],p=>scaled(q[0],q[1],p,()=>{ctx.fillStyle='#fff';ctx.shadowColor='rgba(0,0,0,.2)';ctx.shadowBlur=20;rr(-140,-90,280,180,24);ctx.fill();ctx.shadowBlur=0;ctx.font='46px Anton';ctx.fillStyle=C.navy;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(q[2],0,0);})));
  for(let i=0;i<2;i++){const q=prog(t,tt[i+1]-.3,.6);if(q>0){ctx.font='80px Anton';ctx.fillStyle='#16A34A';ctx.textAlign='center';ctx.fillText('₹',lerp(pts[i][0],pts[i+1][0],eOut(q)),700);}}
  inAt(t,A.sms-.3,p=>scaled(540,1180,p,()=>{phone(0,0,360,{});bubble(0,-30,300,120,'₹ DEBITED\nFASTag',{size:36,col:'#fff'});}));
  headline(t,'MONEY MOVES LATER',a+.05,{y:300,col:'#15803D',size:96});}
function sScale(t,a,b){bgDark();counter(540,720,0,11.86,t,a+.05,1.4,v=>v.toFixed(2)+' CR',170,C.gold,{stroke:'#0B0D1E'});note(540,830,'FASTags issued till Dec 2025 (MoRTH, Parliament reply)',{size:26,col:'rgba(255,255,255,.7)'});
  counter(540,1140,0,1.05,t,Math.min(A.one-.2,a+1.2),1,v=>v.toFixed(2)+' CR / DAY',140,'#38BDF8',{stroke:'#0B0D1E'});note(540,1240,'NH toll payments per day, FY26 (105 lakh)',{size:26,col:'rgba(255,255,255,.7)'});
  headline(t,'INDIA SCALE',a+.05,{y:300,col:K.tag,fg:'#fff',size:110});}
function sTime(t,a,b){bgStudio('#FEF3C7','#FCD34D');stopwatch(320,900,190,t<A.forty-.2?clamp(prog(t,a,1.2)):1,C.red,'');label(320,1160,'12 MIN',{size:72,col:C.red});
  inAt(t,A.forty-.3,p=>scaled(760,900,p,()=>{stopwatch(0,0,150,.07,'#16A34A','');label(0,240,'40 SEC',{size:72,col:'#16A34A'});}));
  note(540,1360,'Average crossing time, NETC impact assessment 2024-25',{size:26});headline(t,'BEFORE vs NOW',a+.05,{y:300,col:C.navy,size:104});}
function sPayoff(t,a,b){studio(t,{zoom:lerp(1.03,1.1,eIO(prog(t,a,b-a)))});photoHost(t,{x:540,y:740,sc:1.1,enter:a,poses:[[a,'explain'],[A.pays-1,'explainWide']],exprs:[[a,'happy'],[A.pays-1,'excited']]});
  if(t<A.pays-.8)headline(t,'NO BATTERY.\nNO SIGNAL.',a+.05,{y:270,size:96,col:K.tag});else headline(t,'JUST AN ECHO\nTHAT PAYS',A.pays-.8,{y:270,col:C.gold,fg:C.navy,size:96});dust(t,'rgba(255,220,140,.7)',40);}
