// ---------- reel 20: full bars, no internet in a crowd ----------
const K={sig:'#22C55E',lane:'#38BDF8',jam:'#EF4444'};
function bars(x,y,s,n=4,col=K.sig){ctx.save();ctx.translate(x,y);for(let i=0;i<4;i++){ctx.fillStyle=i<n?col:'rgba(0,0,0,.2)';rr(i*s*.3,-s*(.3+i*.23),s*.22,s*(.3+i*.23),s*.04);ctx.fill();}ctx.restore();}
function spinner(x,y,r,t){ctx.save();ctx.translate(x,y);ctx.rotate(t*5);ctx.lineWidth=r*.22;ctx.lineCap='round';ctx.strokeStyle='#94A3B8';ctx.beginPath();ctx.arc(0,0,r,0,4.6);ctx.stroke();ctx.restore();}
function lanes(x,y,w,h,n,t,dens,jam=0){ctx.save();ctx.fillStyle='#1E293B';rr(x-w/2,y-h/2,w,h,24);ctx.fill();ctx.strokeStyle='rgba(255,255,255,.5)';ctx.setLineDash([30,24]);ctx.lineWidth=5;
  for(let i=1;i<n;i++){ctx.beginPath();ctx.moveTo(x-w/2+i*w/n,y-h/2+10);ctx.lineTo(x-w/2+i*w/n,y+h/2-10);ctx.stroke();}ctx.setLineDash([]);
  const m=Math.floor(dens);for(let k=0;k<m;k++){const L=k%n,sp=jam?0.05:0.35+rand(k)*.3;const q=(rand(k+3)+t*sp)%1;const px=x-w/2+(L+.5)*w/n+(jam?(rand(k+7)-.5)*w/n*.6:0);const py=y+h/2-20-q*(h-40);
    ctx.fillStyle=jam?(k%3?K.jam:'#FCA5A5'):K.lane;rr(px-16,py-24,32,48,8);ctx.fill();}ctx.restore();}
function truck(x,y,s){ctx.save();ctx.translate(x,y);ctx.fillStyle='#F8FAFC';rr(-s,-s*.45,s*1.35,s*.55,s*.06);ctx.fill();ctx.fillStyle='#2F6BFF';rr(s*.4,-s*.4,s*.55,s*.5,s*.08);ctx.fill();ctx.fillStyle='#BFE3FF';rr(s*.6,-s*.33,s*.28,s*.2,s*.04);ctx.fill();
  ctx.fillStyle='#111';ctx.beginPath();ctx.arc(-s*.65,s*.14,s*.14,0,7);ctx.arc(-s*.2,s*.14,s*.14,0,7);ctx.arc(s*.7,s*.14,s*.14,0,7);ctx.fill();tower(-s*.35,-s*.45,s*.7,C.red);ctx.restore();}
function crowdDots(cx,cy,w,h,n,t){for(let i=0;i<n;i++){const x=cx-w/2+rand(i)*w,y=cy-h/2+rand(i+11)*h;ctx.fillStyle=['#F97316','#FACC15','#38BDF8','#F472B6','#fff'][i%5];ctx.beginPath();ctx.arc(x,y+Math.sin(t*6+i)*3,7,0,7);ctx.fill();
  if(i%9==0){ctx.fillStyle='rgba(255,255,255,.85)';ctx.fillRect(x-5,y-26,10,16);}}}
function buildScenes(){A={};
  A.bars=at('bars');A.send=at('send');A.crowd=at('crowd');A.tower=at('tower');A.lanes=at('lanes');A.smooth=at('smooth');A.stadium=at('stadium');A.six=at('six');
  A.fight=at('fights');A.turn=at('turn');A.loud=at('loud');A.crowded=at('crowded');A.trucks=at('trucks');A.wheels=at('wheels');A.seventy=at('seventy');A.four=at('four');A.phone=at('phone',0,wi('loads'));A.crowd2=at('crowd',0,wi('loads'));
  buildFromLines([sHook,sTower,sLanes,sNormal,sStadium,sJam,sTwist,sCow,sKumbh,sPayoff],[1,0,0,0,0,0,1,0,0,1]);}
function sHook(t,a,b){studio(t,{zoom:lerp(1.12,1.03,eIO(prog(t,a,b-a)))});photoHost(t,{x:770,y:760,sc:1.05,poses:[[0,'shrug'],[A.crowd-.4,'point']],exprs:[[0,'surprised'],[A.crowd-.4,'suspicious']]});
  inAt(t,.1,p=>scaled(290,960,p,()=>{phone(0,0,460,{});bars(-70,-130,120);bubble(0,40,200,90,'Hi!',{size:46,col:'#DCFCE7'});spinner(80,130,30,t);}));
  headline(t,t<A.crowd-.4?'FULL BARS...':'...NO INTERNET?',t<A.crowd-.4?.05:A.crowd-.4,{y:270,size:100,col:t<A.crowd-.4?'#15803D':C.red});dust(t);}
function sTower(t,a,b){bgStudio('#E0F2FE','#93C5FD');inAt(t,a+.1,p=>scaled(220,1050,p,()=>phone(0,0,300,{})));inAt(t,A.tower-.3,p=>scaled(560,1200,p,()=>{tower(0,0,330);waves(0,-470,40,t);}));
  inAt(t,A.tower+.3,p=>scaled(860,820,p,()=>{ctx.fillStyle='#2F6BFF';ctx.beginPath();ctx.arc(0,0,120,0,7);ctx.fill();ctx.strokeStyle='#BFE3FF';ctx.lineWidth=6;ctx.beginPath();ctx.ellipse(0,0,50,120,0,0,7);ctx.moveTo(-120,0);ctx.lineTo(120,0);ctx.stroke();label(0,170,'INTERNET',{size:40})}));
  ctx.strokeStyle='rgba(15,27,45,.5)';ctx.setLineDash([14,14]);ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(300,960);ctx.lineTo(500,760);ctx.moveTo(640,760);ctx.lineTo(760,800);ctx.stroke();ctx.setLineDash([]);
  headline(t,'PHONE → TOWER',a+.05,{y:300,col:'#0369A1',size:104});}
function sLanes(t,a,b){bgDark();tower(540,720,170,'#38BDF8');lanes(540,1080,760,560,6,t,clamp(prog(t,A.lanes-.4,.6))*6);
  inAt(t,A.lanes,p=>label(540,1400,'LIMITED RADIO LANES',{size:54,col:'#0369A1',a:clamp(p)}));headline(t,'RADIO SPACE',a+.05,{y:300,col:'#0369A1',fg:'#fff',size:110});}
function sNormal(t,a,b){bgStudio('#DCFCE7','#86EFAC');lanes(540,960,760,700,6,t,7);inAt(t,A.smooth-.2,p=>scaled(540,1400,p,()=>{tick(-200,0,50,1);label(60,0,'SMOOTH',{size:64,col:'#15803D'});}));
  headline(t,'NORMAL DAY',a+.05,{y:300,col:'#15803D',size:110});}
function sStadium(t,a,b){bgDark();ctx.save();ctx.fillStyle='#14532D';ctx.beginPath();ctx.ellipse(540,960,420,280,0,0,7);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(540,960,160,90,0,0,7);ctx.stroke();ctx.restore();
  ctx.save();ctx.beginPath();ctx.ellipse(540,960,520,400,0,0,7);ctx.ellipse(540,960,430,290,0,0,7,true);ctx.clip();crowdDots(540,960,1040,800,Math.floor(clamp(prog(t,a,1.2))*900),t);ctx.restore();
  inAt(t,A.six-.2,p=>bigText(540,960,'6!',220,C.gold,{stroke:'#0B0D1E',sc:p}));headline(t,'NOW: A STADIUM',a+.05,{y:300,col:C.orange,fg:'#fff',size:104});}
function sJam(t,a,b){bgDark();shake(t,a,b-a,6);lanes(540,960,760,700,6,t,60,1);
  inAt(t,A.turn-.3,p=>scaled(540,700,p,()=>{bubble(-200,0,280,100,'MY TURN?',{size:44,col:'#FEE2E2'});bubble(200,60,280,100,'ME FIRST!',{size:44,col:'#FEE2E2',tail:-1});}));
  inAt(t,A.fight-.2,p=>label(540,1400,'EVERYONE WAITS',{size:60,col:C.red,a:clamp(p)}));headline(t,'TRAFFIC JAM',a+.05,{y:300,col:C.red,fg:'#fff',size:110});}
function sTwist(t,a,b){studio(t,{zoom:1.05,dim:.1});photoHost(t,{x:760,y:770,sc:1.02,enter:a,poses:[[a,'point'],[A.crowded-.3,'explain']],exprs:[[a,'suspicious'],[A.loud,'smirk'],[A.crowded,'serious']]});
  inAt(t,A.loud-.3,p=>scaled(290,720,p,()=>{glassPanel(-200,-120,400,240,1);bars(-90,60,140);label(0,-80,'LOUDNESS ✔',{size:40,col:'#15803D'});}));
  inAt(t,A.crowded-.3,p=>scaled(290,1050,p,()=>{glassPanel(-200,-120,400,240,1);ctx.font='90px Anton';ctx.fillStyle=C.red;ctx.textAlign='center';ctx.fillText('???',0,40);label(0,-80,'CROWD: NOT SHOWN',{size:36,col:C.red});}));
  headline(t,'THE TWIST',a+.05,{y:290,col:C.red,size:110});}
function sCow(t,a,b){bgStudio('#FEF3C7','#FCD34D');ctx.fillStyle='#78716C';ctx.fillRect(0,1240,W,140);const x=lerp(1300,540,eOut(prog(t,A.trucks-.4,1.4)));truck(x,1190,300);
  if(t>A.trucks+1)waves(x-105,1190-135-460,30,t,'rgba(239,68,68,');inAt(t,A.wheels-.2,p=>label(540,1430,'CELL ON WHEELS (COW)',{size:54,col:C.navy,a:clamp(p)}));
  headline(t,'TOWERS ON TRUCKS',a+.05,{y:300,col:'#B45309',size:100});}
function sKumbh(t,a,b){bgDark();counter(540,720,0,78,t,A.seventy-.3,1,v=>Math.round(v)+' COWs',170,C.gold,{stroke:'#0B0D1E'});note(540,830,'Airtel at Maha Kumbh 2025 (Airtel, ET Telecom)',{size:26,col:'rgba(255,255,255,.7)'});
  counter(540,1130,0,400,t,A.four-.2,1,v=>Math.round(v)+' MILLION',150,'#38BDF8',{stroke:'#0B0D1E'});note(540,1230,'5G data requests on one peak day, as Jio and Ericsson said',{size:26,col:'rgba(255,255,255,.7)'});
  headline(t,'MAHA KUMBH',a+.05,{y:300,col:C.orange,fg:'#fff',size:110});}
function sPayoff(t,a,b){studio(t,{zoom:lerp(1.03,1.1,eIO(prog(t,a,b-a)))});photoHost(t,{x:540,y:740,sc:1.1,enter:a,poses:[[a,'explain'],[A.crowd2-.6,'explainWide']],exprs:[[a,'happy'],[A.crowd2-.6,'excited']]});
  if(t<A.crowd2-.7)headline(t,'NOT YOUR PHONE',a+.05,{y:270,size:100,col:C.navy});else headline(t,"IT'S THE CROWD",A.crowd2-.7,{y:270,col:C.gold,fg:C.navy,size:104});dust(t,'rgba(255,220,140,.7)',40);}
