// ---------- reel 21: stop charging to 100% ----------
const K={bat:'#22C55E',hot:'#EF4444',ion:'#38BDF8'};
function battery(x,y,w,h,lvl,{col=K.bat,txt=null,health=1}={}){ctx.save();ctx.translate(x,y);ctx.fillStyle='#1F2937';rr(-w/2,-h/2,w,h,w*.12);ctx.fill();ctx.fillRect(-w*.18,-h/2-h*.07,w*.36,h*.08);
  const ih=(h-24)*health;ctx.strokeStyle='rgba(255,255,255,.25)';ctx.lineWidth=4;if(health<1){ctx.setLineDash([12,10]);rr(-w/2+12,-h/2+12,w-24,h-24-ih,8);ctx.stroke();ctx.setLineDash([]);}
  const fh=ih*lvl;ctx.fillStyle=col;rr(-w/2+12,h/2-12-fh,w-24,fh,8);ctx.fill();if(txt){ctx.font=`${w*.3}px Anton`;ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineWidth=8;ctx.strokeStyle='#0B0D1E';ctx.strokeText(txt,0,0);ctx.fillText(txt,0,0);}ctx.restore();}
function thermo(x,y,s,lvl,col=K.hot){ctx.save();ctx.translate(x,y);ctx.fillStyle='#fff';rr(-s*.15,-s,s*.3,s*1.1,s*.15);ctx.fill();ctx.beginPath();ctx.arc(0,s*.2,s*.26,0,7);ctx.fill();ctx.fillStyle=col;ctx.beginPath();ctx.arc(0,s*.2,s*.19,0,7);ctx.fill();ctx.fillRect(-s*.07,s*.1-lvl*s*1.0,s*.14,lvl*s*1.0);ctx.restore();}
function sun(x,y,r,t){ctx.save();ctx.translate(x,y);ctx.rotate(t*.4);ctx.fillStyle='#FDBA3D';for(let i=0;i<12;i++){ctx.rotate(Math.PI/6);ctx.fillRect(r*1.1,-6,r*.45,12);}ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fill();ctx.restore();}
function carSide(x,y,s){ctx.save();ctx.translate(x,y);ctx.fillStyle='#E11D48';rr(-s,-s*.3,s*2,s*.45,s*.12);ctx.fill();ctx.beginPath();ctx.moveTo(-s*.6,-s*.3);ctx.lineTo(-s*.35,-s*.72);ctx.lineTo(s*.4,-s*.72);ctx.lineTo(s*.7,-s*.3);ctx.fill();
  ctx.fillStyle='#BFE3FF';ctx.beginPath();ctx.moveTo(-s*.48,-s*.32);ctx.lineTo(-s*.3,-s*.64);ctx.lineTo(s*.35,-s*.64);ctx.lineTo(s*.56,-s*.32);ctx.fill();ctx.fillStyle='#111';ctx.beginPath();ctx.arc(-s*.55,s*.15,s*.2,0,7);ctx.arc(s*.55,s*.15,s*.2,0,7);ctx.fill();ctx.restore();}
function toggle(x,y,on,txt){ctx.save();ctx.translate(x,y);ctx.fillStyle='#fff';ctx.shadowColor='rgba(0,0,0,.15)';ctx.shadowBlur=20;rr(-380,-70,760,140,30);ctx.fill();ctx.shadowBlur=0;ctx.font='600 40px Mont';ctx.fillStyle=C.navy;ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillText(txt,-340,0);
  ctx.fillStyle=on>.5?K.bat:'#CBD5E1';rr(190,-36,150,72,36);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(lerp(226,304,on),0,30,0,7);ctx.fill();ctx.restore();}
function buildScenes(){A={};
  A.hundred=at('hundred');A.shrink=at('shrinking');A.lith=at('lithium-ion');A.ions=at('ions');A.volt=at('voltage');A.stress=at('stresses');A.hours=at('hours');
  A.heat=at('heat');A.thirty=at('thirty');A.perm=at('permanently');A.summer=at('summer');A.hotter=at('hotter');A.knows=at('knows');A.eighty=at('eighty');A.slows=at('slows');
  A.full=at('full',0,wi('lab'));A.year=at('year');A.forty=at('forty');A.ninety=at('ninety');A.prot=at('protection');A.iph=at('iphone');A.stop=at('stop',0,wi('protection'));A.cool=at('cool');A.years=at('years');
  buildFromLines([sHook,sIons,sVolt,sHours,sHeat,sCar,sTwist,sLab,sToggle,sPayoff],[1,0,0,0,0,0,1,0,0,1]);}
function sHook(t,a,b){studio(t,{zoom:lerp(1.12,1.03,eIO(prog(t,a,b-a)))});photoHost(t,{x:770,y:760,sc:1.05,poses:[[0,'point'],[A.shrink-.3,'shrug']],exprs:[[0,'serious'],[A.shrink,'surprised']]});
  const hl=t<A.shrink?1:lerp(1,.7,eOut(prog(t,A.shrink,1)));inAt(t,.15,p=>scaled(290,960,p,()=>battery(0,0,240,420,1,{txt:'100%',health:hl})));
  headline(t,t<A.shrink-.3?'100% EVERY NIGHT?':'IT SHRINKS',t<A.shrink-.3?.05:A.shrink-.3,{y:270,size:96,col:t<A.shrink-.3?C.navy:K.hot});dust(t);}
function sIons(t,a,b){bgDark();ctx.save();ctx.fillStyle='#334155';rr(160,620,320,620,30);ctx.fill();ctx.fillStyle='#475569';rr(600,620,320,620,30);ctx.fill();ctx.restore();
  label(320,1300,'−',{size:60});label(760,1300,'+',{size:60});const q=clamp(prog(t,A.ions-.5,2.2));
  for(let i=0;i<30;i++){const s=clamp(q*1.4-rand(i)*.4);const x=lerp(640+rand(i+1)*240,200+rand(i+2)*240,eIO(s)),y=660+rand(i+3)*540;ctx.fillStyle=K.ion;ctx.beginPath();ctx.arc(x,y+Math.sin(t*3+i)*6,13,0,7);ctx.fill();}
  inAt(t,A.ions,p=>label(540,560,'Li⁺ IONS MOVE ACROSS',{size:52,col:'#0369A1',a:clamp(p)}));headline(t,'LITHIUM-ION',a+.05,{y:300,col:'#0369A1',fg:'#fff',size:110});}
function sVolt(t,a,b){bgStudio('#FEF3C7','#FCD34D');battery(330,960,240,440,lerp(.3,1,eOut(prog(t,a,1.4))));
  ctx.save();ctx.translate(760,980);ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(0,0,200,Math.PI,0);ctx.fill();const v=lerp(-2.8,-.4,eOut(prog(t,A.volt-.3,1.2)));ctx.strokeStyle=C.navy;ctx.lineWidth=12;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(170*Math.cos(v),170*Math.sin(v));ctx.stroke();ctx.fillStyle=K.hot;ctx.beginPath();ctx.arc(0,0,200,-.7,0);ctx.lineTo(0,0);ctx.fill();ctx.restore();
  label(760,1060,'VOLTAGE',{size:46});inAt(t,A.stress-.2,p=>label(540,1360,'HIGH VOLTAGE = STRESS',{size:58,col:K.hot,a:clamp(p)}));headline(t,'FULLER = HIGHER',a+.05,{y:300,col:'#B45309',size:104});}
function sHours(t,a,b){bgDark();battery(540,960,260,460,1,{txt:'100%'});ctx.save();ctx.translate(540,960);for(let i=0;i<12;i++){ctx.rotate(Math.PI/6);ctx.fillStyle='rgba(255,255,255,.3)';ctx.fillRect(330,-4,30,8);}ctx.rotate(t*2);ctx.fillStyle=C.gold;ctx.fillRect(0,-6,320,12);ctx.restore();
  inAt(t,A.hours-.2,p=>label(540,1360,'HOURS AT 100% = WEAR',{size:56,col:K.hot,a:clamp(p)}));headline(t,'STUCK AT FULL',a+.05,{y:300,col:K.hot,fg:'#fff',size:110});}
function sHeat(t,a,b){bgStudio('#FFE4E6','#FDA4AF');thermo(330,1060,360,lerp(.3,.85,eOut(prog(t,A.heat-.2,1.5))));
  inAt(t,A.thirty-.2,p=>scaled(720,820,p,()=>bigText(0,0,'35°C+',150,K.hot,{stroke:'#fff'})));inAt(t,A.perm-.3,p=>scaled(720,1080,p,()=>label(0,0,'PERMANENT DAMAGE',{size:50,col:K.hot})));
  note(540,1400,'Apple: avoid charging above 35°C ambient',{size:28});headline(t,'HEAT',a+.05,{y:300,col:K.hot,fg:'#fff',size:120});}
function sCar(t,a,b){bgStudio('#FED7AA','#FB923C');sun(840,600,90,t);ctx.fillStyle='#78716C';ctx.fillRect(0,1240,W,160);carSide(480,1160,300);
  inAt(t,A.summer-.2,p=>scaled(480,1010,p,()=>phone(0,0,120,{glow:.6})));inAt(t,A.hotter-.3,p=>scaled(840,960,p,()=>thermo(0,0,260,.98)));
  inAt(t,A.hotter,p=>label(540,1420,'FAR HOTTER THAN 35°C',{size:50,col:K.hot,a:clamp(p)}));headline(t,'INDIAN SUMMER',a+.05,{y:300,col:'#C2410C',size:104});}
function sTwist(t,a,b){studio(t,{zoom:1.05,dim:.1});photoHost(t,{x:760,y:770,sc:1.02,enter:a,poses:[[a,'point'],[A.eighty-.3,'explain']],exprs:[[a,'suspicious'],[A.knows,'smirk'],[A.eighty,'happy']]});
  inAt(t,A.eighty-.6,p=>scaled(300,900,p,()=>{glassPanel(-230,-260,460,520,1);ctx.strokeStyle='rgba(0,0,0,.15)';ctx.lineWidth=3;ctx.strokeRect(-180,-200,360,360);const q=clamp(prog(t,A.eighty-.4,2.2));
    ctx.strokeStyle=K.bat;ctx.lineWidth=12;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-180,160);const n=40;for(let i=1;i<=n*q;i++){const x=i/n;const y=x<.5?x/.5*.8:.8+.2*(1-Math.pow(1-(x-.5)/.5,2));ctx.lineTo(-180+x*360,160-y*360);}ctx.stroke();
    ctx.setLineDash([10,10]);ctx.strokeStyle=C.orange;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(-180,160-288);ctx.lineTo(180,160-288);ctx.stroke();ctx.setLineDash([]);label(-110,-170,'80%',{size:40,col:C.orange});label(80,210,'FAST → SLOW',{size:36,col:K.bat});}));
  headline(t,'THE TWIST',a+.05,{y:290,col:C.red,size:110});}
function sLab(t,a,b){bgDark();inAt(t,A.full-.3,p=>scaled(300,880,p,()=>{battery(0,0,220,400,.8,{col:'#F59E0B',txt:'80%'});label(0,280,'KEPT FULL',{size:44,col:K.hot});}));
  inAt(t,A.forty-.3,p=>scaled(780,880,p,()=>{battery(0,0,220,400,.96,{txt:'96%'});label(0,280,'KEPT AT 40%',{size:44,col:'#15803D'});}));
  note(540,1290,'Capacity after 1 year at 25°C. Battery University estimate.',{size:26,col:'rgba(255,255,255,.75)'});headline(t,'AFTER ONE YEAR',a+.05,{y:300,col:'#0369A1',fg:'#fff',size:104});}
function sToggle(t,a,b){bgStudio('#E0F2FE','#93C5FD');const on=clamp(prog(t,A.prot,.4));toggle(540,700,on,'Battery protection');
  ['iPhone: Charge limit 80%','Samsung: Protect battery','Pixel: Limit to 80%'].forEach((s,i)=>inAt(t,A.iph-.3+i*.35,p=>scaled(540,900+i*160,p,()=>label(0,0,s.toUpperCase(),{size:42,col:C.navy}))));
  note(540,1400,'Menu names vary by model and software version',{size:26});headline(t,'TURN THIS ON',a+.05,{y:300,col:'#15803D',size:110});}
function sPayoff(t,a,b){studio(t,{zoom:lerp(1.03,1.1,eIO(prog(t,a,b-a)))});photoHost(t,{x:540,y:740,sc:1.1,enter:a,poses:[[a,'explain'],[A.years-.8,'explainWide']],exprs:[[a,'happy'],[A.years-.8,'excited']]});
  if(t<A.years-.9)headline(t,'STOP AT 80.\nKEEP IT COOL.',a+.05,{y:270,size:96,col:C.navy});else headline(t,'YEARS LONGER',A.years-.9,{y:270,col:C.gold,fg:C.navy,size:110});dust(t,'rgba(255,220,140,.7)',40);}
