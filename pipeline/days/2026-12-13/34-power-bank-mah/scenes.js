// ---------- reel 34: why a 20,000 mAh power bank gives your phone only ~12,000 ----------
const K={pb:'#334155',cell:'#22C55E',volt:'#38BDF8',heat:'#F97316',bad:'#F43F5E',ok:'#22C55E',wh:'#FACC15'};
const aw=(w,li,last=0)=>{let r=null;for(const x of WORDS)if(x[3]===li&&norm(x[0])===norm(w)){r=x[1];if(!last)return r;}if(r!==null)return r;console.error('anchor missing',w,li);return LS(li);};
const fmtK=v=>Math.round(v).toLocaleString('en-IN');
function pbank(x,y,s,{txt='20,000 mAh',xray=0,glow=0,back=0}={}){ctx.save();ctx.translate(x,y);const w=s*.62,h=s;
  if(glow>0){ctx.shadowColor=`rgba(249,115,22,${glow})`;ctx.shadowBlur=90*glow;}
  ctx.fillStyle=K.pb;rr(-w/2,-h/2,w,h,s*.08);ctx.fill();ctx.shadowBlur=0;
  ctx.fillStyle='rgba(255,255,255,.08)';rr(-w/2+s*.03,-h/2+s*.03,w*.35,h-s*.06,s*.06);ctx.fill();
  if(xray>0){ctx.globalAlpha=xray;ctx.fillStyle='rgba(15,23,42,.85)';rr(-w/2+s*.04,-h/2+s*.1,w-s*.08,h*.72,s*.05);ctx.fill();
    for(let i=0;i<3;i++)cell(-w*.28+i*w*.28,-h*.08,s*.5,1);ctx.globalAlpha=1;}
  else if(!back){ctx.fillStyle='#E2E8F0';ctx.font=`800 ${s*.1}px Anton`;ctx.textAlign='center';ctx.textBaseline='middle';
    const p=txt.split(' ');ctx.fillText(p[0],0,-h*.06);ctx.font=`700 ${s*.07}px Mont`;ctx.fillText(p[1]||'',0,h*.06);}
  for(let i=0;i<4;i++){ctx.fillStyle=i<3?K.ok:'#475569';ctx.beginPath();ctx.arc(-w*.24+i*w*.16,h*.4,s*.022,0,7);ctx.fill();}
  ctx.fillStyle='#0F172A';rr(-s*.08,-h/2-s*.015,s*.16,s*.04,s*.01);ctx.fill();ctx.restore();}
function cell(x,y,s,a=1){ctx.save();ctx.translate(x,y);ctx.globalAlpha*=a;const w=s*.32,h=s;ctx.fillStyle=K.cell;rr(-w/2,-h/2,w,h,w*.25);ctx.fill();
  ctx.fillStyle='#A7F3D0';rr(-w/2+w*.12,-h/2+h*.06,w*.2,h*.86,w*.1);ctx.fill();ctx.fillStyle='#CBD5E1';rr(-w*.22,-h/2-s*.04,w*.44,s*.05,s*.01);ctx.fill();
  ctx.fillStyle='#064E3B';ctx.font=`700 ${s*.11}px Mont`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.save();ctx.rotate(-Math.PI/2);ctx.fillText('3.7 V',0,0);ctx.restore();ctx.restore();}
function battIcon(x,y,s,frac,col=K.ok){ctx.save();ctx.translate(x,y);ctx.strokeStyle='#fff';ctx.lineWidth=s*.07;rr(-s*.3,-s*.5,s*.6,s,s*.08);ctx.stroke();ctx.fillStyle='#fff';rr(-s*.1,-s*.6,s*.2,s*.08,s*.02);ctx.fill();
  const fh=(s-s*.16)*clamp(frac);ctx.fillStyle=col;rr(-s*.22,s*.42-fh,s*.44,fh,s*.04);ctx.fill();ctx.restore();}
function heatWaves(x,y,t,n=4){ctx.save();ctx.strokeStyle='rgba(249,115,22,.8)';ctx.lineWidth=8;ctx.lineCap='round';for(let i=0;i<n;i++){const ox=x+(i-(n-1)/2)*70,ph=(t*1.2+i*.3)%1;ctx.globalAlpha=1-ph;ctx.beginPath();
  for(let k=0;k<=20;k++){const yy=y-ph*160-k*8;ctx.lineTo(ox+Math.sin(k*.6+t*6)*12,yy);}ctx.stroke();}ctx.restore();}
function buildScenes(){A={};
  A.bought=aw('bought',0);A.twelve=aw('twelve',0);A.vanish=aw('vanish',1);A.physics=aw('physics',1);
  A.lithium=aw('lithium',2);A.three=aw('three',2);A.five=aw('five',3);A.more=aw('more',3);
  A.boosts=aw('boosts',4);A.same=aw('same',4);A.shrinks=aw('shrinks',4);A.alone=aw('alone',5);A.under=aw('under',5);
  A.heat=aw('heat',6);A.warm=aw('warm',6);A.twist=aw('twist',7);A.back=aw('back',7);A.rated=aw('rated',7);
  A.typical=aw('typical',8);A.only=aw('only',8);A.loses=aw('loses',9);A.three9=aw('three',9);A.four=aw('four',9);
  A.watt=aw('watt',10);A.big=aw('big',10);A.front=aw('front',10);
  buildFromLines([sHook,sVanish,sCells,sPort,sBoost,sMath,sHeat,sTwist,sLabel,sCharges,sPayoff],[1,0,0,0,0,0,0,1,0,0,1]);}
function sHook(t,a,b){studio(t,{zoom:lerp(1.12,1.03,eIO(prog(t,a,b-a))),dim:.15});photoHost(t,{x:800,y:800,sc:.98,poses:[[0,'point'],[A.twelve-.4,'shrug']],exprs:[[0,'serious'],[A.twelve,'surprised']]});
  inAt(t,.05,p=>scaled(300,820,p,()=>pbank(0,0,520)));
  inAt(t,A.twelve-.2,p=>scaled(300,1240,p,()=>label(0,0,'ONLY ~12,000',{size:56,col:K.bad,fg:'#fff'})));
  headline(t,'20,000 mAh?',.05,{y:280,size:120,col:C.navy});dust(t);}
function sVanish(t,a,b){bgDark();
  counter(540,700,20000,12000,t,a+.2,1.6,v=>fmtK(v),170,'#fff',{stroke:C.navy});
  inAt(t,A.vanish-.3,p=>scaled(540,930,p,()=>label(0,0,'− 8,000 mAh',{size:70,col:K.bad,fg:'#fff'})));
  inAt(t,A.physics-.1,p=>scaled(540,1200,p,()=>bigText(0,0,'PHYSICS',150,C.gold,{stroke:C.navy})));
  if(t>A.physics-.1)shake(t,A.physics,.3,8);headline(t,'WHERE DID IT GO?',a+.05,{y:300,col:K.bad,fg:'#fff',size:104});}
function sCells(t,a,b){bgStudio('#DCFCE7','#86EFAC');const xp=clamp(prog(t,a+.3,.8));
  scaled(540,840,1,()=>pbank(0,0,720,{xray:xp}));
  inAt(t,A.lithium-.1,p=>scaled(540,1300,p,()=>label(0,0,'LITHIUM CELLS',{size:56,col:'#065F46',fg:'#fff'})));
  inAt(t,A.three-.1,p=>scaled(860,560,p,()=>label(0,0,'≈ 3.7 V',{size:64,col:C.gold,fg:C.navy})));
  headline(t,'OPEN IT UP',a+.05,{y:300,col:'#065F46',fg:'#fff',size:112});}
function sPort(t,a,b){bgDark();inAt(t,a+.05,p=>scaled(330,820,p,()=>cell(0,0,420)));
  inAt(t,a+.3,p=>scaled(780,820,p,()=>phone(0,0,560,{glow:.4})));
  inAt(t,A.five-.2,p=>{ctx.save();ctx.globalAlpha=clamp(p);ctx.strokeStyle=K.volt;ctx.lineWidth=10;ctx.setLineDash([22,16]);ctx.lineDashOffset=-t*60;ctx.beginPath();ctx.moveTo(420,820);ctx.lineTo(640,820);ctx.stroke();ctx.restore();});
  inAt(t,A.five-.1,p=>scaled(780,1260,p,()=>label(0,0,'WANTS 5 V+',{size:58,col:K.volt,fg:C.navy})));
  inAt(t,a+.1,p=>scaled(330,1260,p,()=>label(0,0,'HAS 3.7 V',{size:58,col:K.cell,fg:C.navy})));
  headline(t,'VOLTAGE GAP',a+.05,{y:300,col:K.volt,fg:C.navy,size:112});}
function sBoost(t,a,b){bgDark();
  inAt(t,a+.05,p=>scaled(540,620,p,()=>{chip(0,0,190,K.volt);ctx.fillStyle='#fff';ctx.font='700 34px Mont';ctx.textAlign='center';ctx.fillText('BOOST',0,150);}));
  if(t>A.boosts){ctx.save();ctx.fillStyle=K.volt;ctx.font='800 70px Anton';ctx.textAlign='center';ctx.fillText('3.7 V  →  5 V',540,860);ctx.restore();}
  const sp=clamp(prog(t,A.shrinks-.4,1.2));
  inAt(t,A.same-.2,p=>{ctx.save();ctx.globalAlpha=clamp(p);ctx.fillStyle=K.wh;rr(160,940,300,90,16);ctx.fill();rr(620,940,300,90,16);ctx.fill();ctx.fillStyle=C.navy;ctx.font='800 46px Anton';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('74 Wh',310,985);ctx.fillText('74 Wh',770,985);ctx.restore();
    note(540,1060,'Energy (watt hours) stays the same',{size:30,col:'rgba(255,255,255,.8)'});});
  inAt(t,A.same,p=>{ctx.save();ctx.globalAlpha=clamp(p);ctx.fillStyle=K.cell;rr(160,1110,300,180,16);ctx.fill();const w=lerp(300,222,sp);ctx.fillStyle=K.bad;rr(620,1110,w,180,16);ctx.fill();
    ctx.fillStyle='#fff';ctx.font='800 48px Anton';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('20,000',310,1180);ctx.fillText(fmtK(lerp(20000,14800,sp)),620+w/2,1180);ctx.font='600 26px Mont';ctx.fillText('mAh @ 3.7 V',310,1250);ctx.fillText('mAh @ 5 V',620+w/2,1250);ctx.restore();});
  headline(t,'SAME ENERGY,\nSMALLER NUMBER',a+.05,{y:270,col:K.volt,fg:C.navy,size:90});}
function sMath(t,a,b){bgStudio('#E0F2FE','#7DD3FC');
  const rows=['20,000 mAh × 3.7 V','= 74 Wh','74 Wh ÷ 5 V','≈ 14,800 mAh'];
  rows.forEach((s,i)=>inAt(t,a+.15+i*.45,p=>scaled(540,620+i*170,p,()=>bigText(0,0,s,i===3?110:80,i===3?K.bad:C.navy,{stroke:'#fff'}))));
  inAt(t,A.under,p=>note(540,1340,'Before any losses. Cells are usually rated at 3.6–3.7 V.',{size:28}));
  headline(t,'THE MATH',a+.05,{y:300,col:C.navy,fg:'#fff',size:120});}
function sHeat(t,a,b){bgDark();const g=clamp(prog(t,a+.2,1.5));scaled(540,860,1,()=>pbank(0,0,640,{glow:g}));
  if(t>A.heat-.3)heatWaves(540,500,t);
  inAt(t,A.heat,p=>scaled(540,1290,p,()=>label(0,0,'ENERGY LOST AS HEAT',{size:52,col:K.heat,fg:'#fff'})));
  note(540,1380,'Anker: boost circuits are about 80–85% efficient',{size:26,col:'rgba(255,255,255,.75)'});
  headline(t,'WHY IT GETS WARM',a+.05,{y:300,col:K.heat,fg:'#fff',size:104});}
function sTwist(t,a,b){studio(t,{zoom:1.05,dim:.15});photoHost(t,{x:780,y:780,sc:1.0,enter:a,poses:[[a,'point'],[A.rated-.3,'explain']],exprs:[[a,'suspicious'],[A.back,'smirk']]});
  inAt(t,A.back-.4,p=>scaled(270,780,p,()=>{pbank(0,0,560,{back:1});ctx.fillStyle='#E2E8F0';for(let i=0;i<7;i++){rr(-130,-180+i*44,i===4?260:200,16,6);ctx.fill();}
    if(t>A.rated-.1){ctx.strokeStyle=C.gold;ctx.lineWidth=8;rr(-150,-6,300,52,12);ctx.stroke();}}));
  inAt(t,A.rated-.1,p=>label(270,1130,'RATED CAPACITY',{size:44,col:C.gold,fg:C.navy,a:clamp(p)}));
  headline(t,'THE TWIST',a+.05,{y:280,col:C.red,fg:'#fff',size:110});}
function sLabel(t,a,b){bgStudio('#F1F5F9','#CBD5E1');inAt(t,a+.05,p=>scaled(540,830,p,()=>{ctx.fillStyle='#fff';ctx.shadowColor='rgba(0,0,0,.2)';ctx.shadowBlur=30;rr(-420,-330,840,660,30);ctx.fill();ctx.shadowBlur=0;
    ctx.fillStyle=C.navy;ctx.font='800 50px Anton';ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillText('SPECIFICATIONS',-370,-260);
    ctx.font='600 36px Mont';ctx.fillText('Cell capacity:',-370,-150);ctx.fillText('20,000 mAh  3.7 V  74 Wh',-370,-95);
    const hl=t>A.only-.2;if(hl){ctx.fillStyle='rgba(250,204,21,.5)';rr(-390,-20,780,170,16);ctx.fill();}
    ctx.fillStyle=hl?'#B91C1C':C.navy;ctx.font='800 40px Mont';ctx.fillText('Rated capacity:',-370,20);ctx.font='800 52px Anton';ctx.fillText('≈ 12,000 mAh  (5 V)',-370,95);
    ctx.fillStyle='#64748B';ctx.font='500 28px Mont';ctx.fillText('Input: 5 V / 2 A   Output: 5 V / 2.4 A',-370,230);}));
  inAt(t,A.only,p=>scaled(540,1300,p,()=>label(0,0,'THE HONEST NUMBER',{size:54,col:K.bad,fg:'#fff'})));
  note(540,1385,'Illustrative label. Anker example: ≈12,140 mAh rated from 20,000 mAh',{size:24});
  headline(t,'READ THE BACK',a+.05,{y:300,col:C.navy,fg:'#fff',size:116});}
function sCharges(t,a,b){bgDark();for(let i=0;i<4;i++){const x=200+i*230;inAt(t,a+.1+i*.15,p=>scaled(x,800,p,()=>battIcon(0,0,230,i<2?1:i===2?.8:0,i<3?K.ok:'#475569')));}
  inAt(t,A.four-.1,p=>cross(890,800,110,clamp(p)));
  inAt(t,A.loses-.1,p=>scaled(540,520,p,()=>label(0,0,'PHONE CHARGING LOSS ~15%',{size:44,col:K.heat,fg:'#fff'})));
  inAt(t,A.three9-.2,p=>scaled(540,1180,p,()=>bigText(0,0,'≈ 3, NOT 4',120,C.gold,{stroke:C.navy})));
  note(540,1330,'5,000 mAh phone; Anker estimates about 2.8 charges',{size:26,col:'rgba(255,255,255,.75)'});
  headline(t,'HOW MANY CHARGES?',a+.05,{y:300,col:K.ok,fg:C.navy,size:100});}
function sPayoff(t,a,b){studio(t,{zoom:lerp(1.03,1.1,eIO(prog(t,a,b-a)))});photoHost(t,{x:760,y:760,sc:1.05,enter:a,poses:[[a,'explain'],[A.big-.4,'explainWide']],exprs:[[a,'happy'],[A.front,'smirk']]});
  inAt(t,A.watt-.2,p=>scaled(270,760,p,()=>{pbank(0,0,460);}));inAt(t,A.watt,p=>label(270,1080,'CHECK Wh',{size:52,col:K.wh,fg:C.navy,a:clamp(p)}));
  headline(t,'Wh + RATED\nCAPACITY',a+.05,{y:260,col:C.gold,fg:C.navy,size:100});dust(t,'rgba(255,220,140,.7)',40);}
