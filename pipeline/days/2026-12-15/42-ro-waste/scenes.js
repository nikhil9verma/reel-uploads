// ---------- reel 42: why your RO purifier pours water down the drain (reverse osmosis + reject water) ----------
const K={water:'#38BDF8',waterD:'#0284C7',waterL:'#BAE6FD',salt:'#F59E0B',germ:'#22C55E',metal:'#94A3B8',mem:'#F472B6',body:'#F8FAFC',bodyD:'#CBD5E1',pipe:'#64748B',bad:'#EF4444',ok:'#22C55E'};
const aw=(w,li,last=0)=>{let r=null;for(const x of WORDS)if(x[3]===li&&norm(x[0])===norm(w)){r=x[1];if(!last)return r;}if(r!==null)return r;console.error('anchor missing',w,li);return LS(li);};
function glass(x,y,s,fill,{col=K.water,label=''}={}){ctx.save();ctx.translate(x,y);ctx.beginPath();ctx.moveTo(-s*.4,-s);ctx.lineTo(s*.4,-s);ctx.lineTo(s*.32,0);ctx.lineTo(-s*.32,0);ctx.closePath();
  ctx.save();ctx.clip();ctx.fillStyle=col;ctx.globalAlpha=.85;ctx.fillRect(-s*.5,-s*fill,s,s*fill);ctx.restore();
  ctx.strokeStyle='rgba(255,255,255,.9)';ctx.lineWidth=s*.05;ctx.stroke();if(label){ctx.fillStyle='#fff';ctx.font=`${s*.3}px Anton`;ctx.textAlign='center';ctx.fillText(label,0,s*.4);}ctx.restore();}
function purifier(x,y,s,t){ctx.save();ctx.translate(x,y);ctx.fillStyle=K.body;ctx.shadowColor='rgba(0,0,0,.25)';ctx.shadowBlur=24;rr(-s*.35,-s*.6,s*.7,s*1.2,s*.08);ctx.fill();ctx.shadowBlur=0;
  ctx.fillStyle='#0EA5E9';rr(-s*.25,-s*.45,s*.5,s*.18,s*.04);ctx.fill();ctx.fillStyle='#fff';ctx.font=`${s*.1}px Anton`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('RO',0,-s*.36);
  ctx.fillStyle=K.bodyD;rr(-s*.06,s*.1,s*.12,s*.14,s*.02);ctx.fill();ctx.restore();}
function drop(x,y,s,col=K.water){ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(x,y-s);ctx.quadraticCurveTo(x+s*.8,y,x,y+s*.6);ctx.quadraticCurveTo(x-s*.8,y,x,y-s);ctx.fill();}
function particles(x0,x1,y0,y1,n,t,col,seed,r=10,drift=0){for(let i=0;i<n;i++){const xx=x0+(rand(i+seed)*(x1-x0)+t*drift*(rand(i+seed+3)-.2)*40+(x1-x0)*10)%(x1-x0);const yy=y0+rand(i+seed+9)*(y1-y0)+Math.sin(t*2+i)*6;ctx.fillStyle=col;ctx.beginPath();ctx.arc(xx,yy,r,0,7);ctx.fill();}}
function membrane(x,y0,y1,{clog=0}={}){ctx.save();ctx.strokeStyle=K.mem;ctx.lineWidth=14;ctx.setLineDash([22,10]);ctx.beginPath();ctx.moveTo(x,y0);ctx.lineTo(x,y1);ctx.stroke();ctx.setLineDash([]);
  if(clog>0){ctx.fillStyle=`rgba(245,158,11,${.7*clog})`;ctx.fillRect(x-40*clog-7,y0,40*clog,y1-y0);}ctx.restore();}
function tank(x,y,w,h,lv,col=K.water){ctx.save();ctx.strokeStyle='rgba(255,255,255,.8)';ctx.lineWidth=6;ctx.strokeRect(x,y,w,h);ctx.fillStyle=col;ctx.globalAlpha=.55;ctx.fillRect(x+3,y+h*(1-lv),w-6,h*lv-3);ctx.restore();}
function buildScenes(){A={};
  A.one=aw('one',0);A.clean=aw('clean',0);A.three=aw('three',0);A.drain=aw('drain',0);
  A.fault=aw('fault',1);A.how=aw('how',1);
  A.drifts=aw('drifts',2);A.saltier=aw('saltier',2);A.osmosis=aw('osmosis',2);
  A.flips=aw('flips',3);A.pump=aw('pump',3);A.membrane=aw('membrane',3);A.germ=aw('germ',3);
  A.only=aw('only',4);A.salts=aw('salts',4);A.behind=aw('behind',4);
  A.leftover=aw('leftover',5);A.saltier5=aw('saltier',5,1);A.choke=aw('choke',5);
  A.flushing=aw('flushing',6);A.reject=aw('reject',6);A.sink=aw('sink',6);
  A.twist=aw('twist',7);A.quarter=aw('quarter',7);A.tribunal=aw('tribunal',7);A.sixty=aw('sixty',7);
  A.waste=aw('waste',8);A.mopping=aw('mopping',8);A.flushing8=aw('flushing',8);
  A.price=aw('price',9);A.goes=aw('goes',9);
  buildFromLines([sHook,sNotFault,sOsmosis,sFlip,sThrough,sChoke,sFlush,sTwist,sTip,sPayoff],[1,0,0,0,0,0,0,1,0,1]);}
function sHook(t,a,b){studio(t,{zoom:lerp(1.12,1.03,eIO(prog(t,a,b-a))),dim:.2});
  photoHost(t,{x:830,y:800,sc:.92,poses:[[0,'point'],[A.three-.3,'shrug']],exprs:[[0,'happy'],[A.three,'surprised']]});
  purifier(300,800,380,t);glass(240,1200,150,clamp(prog(t,A.one-.3,1)),{label:''});
  for(let i=0;i<3;i++){const p=pop(t,A.three+i*.2,.4);if(p>0)scaled(150+i*120,1380,p,()=>glass(0,0,90,1,{col:'#7DD3FC'}));}
  if(t>A.clean-.2)scaled(240,960,pop(t,A.clean-.2),()=>label(0,0,'1 CLEAN',{size:40,col:K.ok,fg:'#fff'}));
  inAt(t,A.drain-.2,p=>scaled(270,1240,p,()=>label(0,0,'3 DOWN THE DRAIN',{size:40,col:K.bad,fg:'#fff'})));
  note(540,500,'Older/typical home RO: ~25% kept, ~75% rejected (NIH Roorkee)',{size:25,col:'rgba(255,255,255,.85)'});
  headline(t,t>A.three?'WAIT, WHAT?':'YOUR RO',.05,{y:280,size:110,col:C.navy});dust(t);}
function sNotFault(t,a,b){bgStudio('#E0F2FE','#7DD3FC');purifier(540,960,520,t);
  inAt(t,A.fault-.2,p=>{scaled(540,600,p,()=>label(0,0,'BROKEN?',{size:70,col:'#fff',fg:C.navy}));const q=clamp(prog(t,A.fault+.2,.4));if(q>0){ctx.strokeStyle=K.bad;ctx.lineWidth=14;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(400,600);ctx.lineTo(400+280*q,600);ctx.stroke();}});
  inAt(t,A.how-.1,p=>scaled(540,1340,p,()=>bigText(0,0,"IT'S HOW RO WORKS",84,C.navy,{stroke:'#fff'})));
  headline(t,'NOT A FAULT',a+.05,{y:300,col:K.waterD,fg:'#fff',size:110});}
function sOsmosis(t,a,b){bgDark();const sh=eIO(clamp(prog(t,A.drifts,b-A.drifts-.3)));tank(140,700,360,560,lerp(.6,.45,sh));tank(580,700,360,560,lerp(.6,.75,sh),'#0EA5E9');membrane(540,700,1260);
  particles(600,920,lerp(1040,900,sh),1240,14,t,K.salt,50,11);
  for(let i=0;i<5;i++){const ph=(t*.7+i/5)%1;ctx.fillStyle=K.waterL;ctx.beginPath();ctx.arc(lerp(400,680,ph),1100+i*25,9,0,7);ctx.fill();}
  ctx.fillStyle='#fff';ctx.font='700 30px Mont';ctx.textAlign='center';ctx.fillText('LESS SALTY',320,660);ctx.fillText('SALTIER',760,660);
  inAt(t,A.osmosis-.1,p=>scaled(540,1360,p,()=>label(0,0,'OSMOSIS',{size:70,col:K.water,fg:C.navy})));
  headline(t,'NATURE\'S WAY',a+.05,{y:300,col:K.water,fg:C.navy,size:110});}
function sFlip(t,a,b){bgDark();tank(140,700,360,560,.5,'#0EA5E9');tank(580,700,360,560,.5);membrane(540,700,1260);particles(160,480,1000,1240,16,t,K.salt,10,11);particles(160,480,1000,1240,6,t,K.germ,30,13);
  const p=eIO(clamp(prog(t,A.pump-.2,.6)));ctx.fillStyle='#475569';rr(lerp(-200,150,p),880,180,110,20);ctx.fill();ctx.fillStyle='#fff';ctx.font='32px Anton';ctx.textAlign='center';ctx.fillText('PUMP',lerp(-110,240,p),945);
  if(p>.9){ctx.strokeStyle=C.gold;ctx.lineWidth=12;ctx.beginPath();ctx.moveTo(350,935);ctx.lineTo(500,935);ctx.stroke();ctx.fillStyle=C.gold;ctx.beginPath();ctx.moveTo(520,935);ctx.lineTo(490,915);ctx.lineTo(490,955);ctx.fill();}
  inAt(t,A.flips-.1,p=>scaled(540,600,p,()=>label(0,0,'REVERSE: PUSH IT BACK',{size:52,col:C.gold,fg:C.navy})));
  inAt(t,A.germ-.3,p=>scaled(540,1360,p,()=>label(0,0,'HOLES SMALLER THAN GERMS',{size:46,col:K.mem,fg:'#fff'})));
  note(540,500,'RO membrane pores: roughly 0.0001 micron',{size:26,col:'rgba(255,255,255,.75)'});
  headline(t,'RO FLIPS IT',a+.05,{y:300,col:C.gold,fg:C.navy,size:110});}
function sThrough(t,a,b){bgDark();membrane(540,600,1300);
  for(let i=0;i<10;i++){const ph=(t*.5+i/10)%1;ctx.fillStyle=K.water;ctx.beginPath();ctx.arc(lerp(150,950,ph),650+rand(i)*600,12,0,7);ctx.fill();}
  const items=[[K.salt,'SALT'],[K.metal,'METAL'],[K.germ,'GERM']];items.forEach(([c,n],j)=>{for(let i=0;i<4;i++){const ph=Math.min((t*.5+i/4+j*.1)%1,.0+.45);ctx.fillStyle=c;ctx.beginPath();ctx.arc(lerp(150,520,ph/.45)-(ph>=.45?Math.sin(t*9+i)*6:0),700+j*200+i*40,16,0,7);ctx.fill();}});
  inAt(t,A.only-.1,p=>scaled(800,560,p,()=>label(0,0,'WATER ONLY',{size:50,col:K.water,fg:C.navy})));
  inAt(t,A.salts-.1,p=>scaled(300,1380,p,()=>label(0,0,'SALTS, METALS, GERMS STAY',{size:40,col:K.salt,fg:C.navy})));
  headline(t,'SQUEEZED THROUGH',a+.05,{y:300,col:K.water,fg:C.navy,size:100});}
function sChoke(t,a,b){bgDark();const c=clamp(prog(t,A.leftover,b-A.leftover-.2));tank(140,700,360,560,.6,'#0EA5E9');membrane(540,700,1260,{clog:clamp(prog(t,A.choke-.3,.8))});
  particles(160,480,800,1240,Math.floor(10+c*40),t,K.salt,70,10);
  inAt(t,A.saltier5-.1,p=>scaled(320,600,p,()=>label(0,0,'SALTIER & SALTIER',{size:44,col:K.salt,fg:C.navy})));
  inAt(t,A.choke-.1,p=>scaled(760,1000,p,()=>bigText(0,0,'CHOKED!',96,K.bad,{stroke:'#fff'})));
  headline(t,'THE PROBLEM',a+.05,{y:300,col:K.bad,fg:'#fff',size:110});}
function sFlush(t,a,b){bgStudio('#F1F5F9','#CBD5E1');ctx.fillStyle='#E2E8F0';rr(80,1150,920,80,20);ctx.fill();purifier(300,820,380,t);
  ctx.strokeStyle=K.pipe;ctx.lineWidth=22;ctx.beginPath();ctx.moveTo(370,1000);ctx.lineTo(370,1080);ctx.lineTo(760,1080);ctx.lineTo(760,1150);ctx.stroke();
  const f=t>A.flushing-.2;if(f)for(let i=0;i<6;i++){const ph=(t*.9+i/6)%1;let x,y;if(ph<.2){x=370;y=1000+ph/.2*80;}else if(ph<.85){x=370+(ph-.2)/.65*390;y=1080;}else{x=760;y=1080+(ph-.85)/.15*70;}drop(x,y,14,'#F59E0B');}
  ctx.fillStyle='#1E293B';ctx.beginPath();ctx.ellipse(760,1160,70,18,0,0,7);ctx.fill();ctx.fillStyle='#475569';ctx.font='700 28px Mont';ctx.textAlign='center';ctx.fillText('DRAIN',760,1290);
  inAt(t,A.reject-.1,p=>scaled(700,780,p,()=>label(0,0,'REJECT PIPE',{size:60,col:K.salt,fg:C.navy})));
  headline(t,'FLUSHED AWAY',a+.05,{y:300,col:C.navy,fg:'#fff',size:110});}
function sTwist(t,a,b){studio(t,{zoom:1.05,dim:.2});photoHost(t,{x:820,y:780,sc:.98,enter:a,poses:[[a,'point'],[A.tribunal-.3,'explain']],exprs:[[a,'suspicious'],[A.sixty,'excited']]});
  const base=1230,H1=520;const b1=eIO(clamp(prog(t,A.quarter-.3,.6)))*.25,b2=eIO(clamp(prog(t,A.sixty-.4,.7)))*.6;
  ctx.fillStyle=K.bad;rr(130,base-H1*b1,150,H1*b1,10);ctx.fill();ctx.fillStyle=K.ok;rr(350,base-H1*b2,150,H1*b2,10);ctx.fill();
  ctx.fillStyle='#fff';ctx.font='52px Anton';ctx.textAlign='center';if(b1>.01)ctx.fillText('25%',205,base-H1*b1-20);if(b2>.01)ctx.fillText('60%',425,base-H1*b2-20);
  ctx.font='700 26px Mont';ctx.fillText('OLDER RO',205,base+40);ctx.fillText('NGT ASK',425,base+40);
  note(320,base+80,'Water kept. NGT order 2019; BIS standard now asks 40%+',{size:22,col:'rgba(255,255,255,.9)'});
  headline(t,'THE TWIST',a+.05,{y:280,col:C.red,fg:'#fff',size:110});}
function sTip(t,a,b){bgStudio('#DCFCE7','#86EFAC');ctx.save();ctx.translate(380,1050);ctx.fillStyle='#2563EB';ctx.beginPath();ctx.moveTo(-150,-180);ctx.lineTo(150,-180);ctx.lineTo(120,140);ctx.lineTo(-120,140);ctx.closePath();ctx.fill();ctx.fillStyle=K.waterL;ctx.beginPath();ctx.ellipse(0,-180,150,30,0,0,7);ctx.fill();ctx.restore();
  ctx.save();ctx.translate(760,980);ctx.rotate(Math.sin(t*3)*.15);ctx.strokeStyle='#92400E';ctx.lineWidth=18;ctx.beginPath();ctx.moveTo(0,-300);ctx.lineTo(0,150);ctx.stroke();ctx.fillStyle='#E5E7EB';for(let i=0;i<12;i++){rr(-80+i*13,150,10,90,5);ctx.fill();}ctx.restore();
  inAt(t,A.mopping-.1,p=>scaled(380,620,p,()=>label(0,0,'MOPPING',{size:56,col:'#166534',fg:'#fff'})));
  inAt(t,A.flushing8-.1,p=>scaled(760,620,p,()=>label(0,0,'FLUSHING',{size:56,col:'#166534',fg:'#fff'})));
  note(540,1360,'High-salt water: not for drinking or cooking',{size:28,col:'rgba(20,83,45,.85)'});
  headline(t,"DON'T WASTE IT",a+.05,{y:300,col:'#166534',fg:'#fff',size:108});}
function sPayoff(t,a,b){studio(t,{zoom:lerp(1.03,1.1,eIO(prog(t,a,b-a)))});photoHost(t,{x:800,y:760,sc:1.05,enter:a,poses:[[a,'explain'],[A.goes-.5,'point']],exprs:[[a,'happy'],[A.goes,'smirk']]});
  glass(280,1150,220,1);inAt(t,A.price-.1,p=>scaled(300,850,p,()=>label(0,0,'PRICE: 3 MORE GLASSES',{size:38,col:K.salt,fg:C.navy})));
  headline(t,'EVERY GLASS COSTS',a+.05,{y:280,col:C.gold,fg:C.navy,size:100});dust(t,'rgba(186,230,253,.7)',40);}
