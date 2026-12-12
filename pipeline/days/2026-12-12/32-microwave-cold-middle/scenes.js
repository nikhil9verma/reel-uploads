// ---------- reel 32: why microwaved food is lava outside, cold in the middle ----------
const K={hot:'#EF4444',warm:'#F97316',cold:'#38BDF8',wave:'#A3E635',dal:'#EAB308',glass:'rgba(186,230,253,.55)'};
const aw=(w,li,last=0)=>{let r=null;for(const x of WORDS)if(x[3]===li&&norm(x[0])===norm(w)){r=x[1];if(!last)return r;}if(r!==null)return r;console.error('anchor missing',w,li);return LS(li);};
function bowl(x,y,s,t,{core=1,glow=0}={}){ctx.save();ctx.translate(x,y);ctx.fillStyle=K.glass;ctx.strokeStyle='rgba(255,255,255,.9)';ctx.lineWidth=s*.02;ctx.beginPath();ctx.ellipse(0,0,s*.5,s*.16,0,0,Math.PI*2);ctx.fill();
  ctx.beginPath();ctx.moveTo(-s*.5,0);ctx.quadraticCurveTo(-s*.45,s*.42,0,s*.42);ctx.quadraticCurveTo(s*.45,s*.42,s*.5,0);ctx.fill();ctx.stroke();
  const g=ctx.createRadialGradient(0,0,s*.04,0,0,s*.44);g.addColorStop(0,core?K.cold:K.dal);g.addColorStop(.45,core?'#7DD3FC':K.dal);g.addColorStop(.75,K.warm);g.addColorStop(1,K.hot);
  ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(0,0,s*.44,s*.13,0,0,Math.PI*2);ctx.fill();
  if(glow){ctx.strokeStyle='rgba(255,255,255,.7)';ctx.lineWidth=s*.012;for(let i=0;i<3;i++){const ox=(i-1)*s*.22;ctx.beginPath();for(let k=0;k<20;k++){const yy=-s*.12-k*s*.012;ctx.lineTo(ox+Math.sin(k*.6+t*6+i)*s*.025,yy);}ctx.stroke();}}ctx.restore();}
function oven(x,y,s,t,{door=1,on=0}={}){ctx.save();ctx.translate(x,y);ctx.fillStyle='#E2E8F0';rr(-s*.5,-s*.32,s,s*.64,s*.05);ctx.fill();ctx.fillStyle='#0F172A';rr(-s*.46,-s*.28,s*.68,s*.56,s*.03);ctx.fill();
  if(on){ctx.fillStyle='rgba(250,204,21,.25)';rr(-s*.46,-s*.28,s*.68,s*.56,s*.03);ctx.fill();}
  ctx.fillStyle='#94A3B8';for(let i=0;i<4;i++){ctx.beginPath();ctx.arc(s*.36,-s*.18+i*s*.1,s*.03,0,7);ctx.fill();}ctx.fillStyle='#22C55E';rr(s*.28,s*.2,s*.16,s*.05,s*.01);ctx.fill();ctx.restore();}
function sine(x0,y,w,amp,ph,col,lw=8){ctx.save();ctx.strokeStyle=col;ctx.lineWidth=lw;ctx.lineCap='round';ctx.beginPath();for(let i=0;i<=60;i++){const xx=x0+w*i/60;ctx.lineTo(xx,y+Math.sin(i/60*Math.PI*6+ph)*amp);}ctx.stroke();ctx.restore();}
function molecule(x,y,s,ang){ctx.save();ctx.translate(x,y);ctx.rotate(ang);ctx.fillStyle='#E2E8F0';[[-.55,.42],[.55,.42]].forEach(([a,b])=>{ctx.beginPath();ctx.arc(a*s,b*s,s*.32,0,7);ctx.fill();});
  ctx.fillStyle=K.hot;ctx.beginPath();ctx.arc(0,0,s*.5,0,7);ctx.fill();ctx.font=`${s*.42}px Anton`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff';ctx.fillText('−',0,-s*.05);ctx.fillStyle=C.navy;ctx.fillText('+',-s*.55,s*.45);ctx.fillText('+',s*.55,s*.45);ctx.restore();}
function block(x,y,w,h,p){ctx.save();ctx.translate(x,y);const d=Math.min(w,h)*.16;ctx.fillStyle=K.hot;rr(-w/2,-h/2,w,h,24);ctx.fill();const cw=w-2*d,ch=h-2*d;const g=ctx.createRadialGradient(0,0,10,0,0,Math.max(cw,ch)*.6);
  g.addColorStop(0,lerp(0,1,p)>.9?K.warm:K.cold);g.addColorStop(1,p>.5?K.warm:'#7DD3FC');ctx.fillStyle=g;rr(-cw/2,-ch/2,cw,ch,18);ctx.fill();ctx.restore();}
function spoon(x,y,s,a){ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.fillStyle='#CBD5E1';ctx.beginPath();ctx.ellipse(0,-s*.35,s*.13,s*.2,0,0,7);ctx.fill();ctx.fillRect(-s*.03,-s*.2,s*.06,s*.6);ctx.restore();}
function buildScenes(){A={};
  A.lava=aw('lava',0);A.ice=aw('ice',0);A.reason=aw('reason',0);A.inside=aw('inside',1);A.out=aw('out',1);
  A.magnetron=aw('magnetron',2);A.radio=aw('radio',2);A.billion=aw('billion',2);A.magnets=aw('magnets',3);A.flipping=aw('flipping',3);
  A.heat=aw('heat',4);A.fats=aw('fats',4);A.sugars=aw('sugars',4);A.glass=aw('glass',5);A.bowl=aw('bowl',5);A.food5=aw('food',5);
  A.centimetre=aw('centimetre',6);A.middle=aw('middle',6);A.creep=aw('creep',6);A.twist=aw('twist',7);A.bounce=aw('bounce',7);A.hot=aw('hot',7);A.dead=aw('dead',7);
  A.spins=aw('spins',8);A.drags=aw('drags',8);A.stir=aw('stir',9);A.stand=aw('stand',9);A.spreads=aw('spreads',9);A.outside=aw('outside',10);A.spinning=aw('spinning',10);
  buildFromLines([sHook,sMyth,sMagnetron,sMolecule,sHeat,sBowl,sDepth,sTwist,sSpin,sTips,sPayoff],[1,0,0,0,0,0,0,1,0,0,1]);}
function sHook(t,a,b){studio(t,{zoom:lerp(1.12,1.03,eIO(prog(t,a,b-a))),dim:.15});photoHost(t,{x:800,y:800,sc:.98,poses:[[0,'point'],[A.reason-.4,'shrug']],exprs:[[0,'surprised'],[A.reason-.4,'smirk']]});
  inAt(t,.05,p=>scaled(320,800,p,()=>bowl(0,0,440,t,{glow:1})));
  inAt(t,A.lava-.1,p=>scaled(200,1040,p,()=>label(0,0,'LAVA',{size:52,col:K.hot,fg:'#fff'})));inAt(t,A.ice-.1,p=>scaled(440,1040,p,()=>label(0,0,'ICE COLD',{size:52,col:K.cold,fg:C.navy})));
  headline(t,'HOT EDGE, COLD MIDDLE?',.05,{y:280,size:88,col:C.navy});dust(t);}
function sMyth(t,a,b){bgDark();inAt(t,a+.05,p=>scaled(540,800,p,()=>{oven(0,0,640,t);bowl(-60,40,240,t);}));
  inAt(t,A.inside-.2,p=>scaled(540,1170,p,()=>bigText(0,0,'INSIDE OUT?',130,C.gold,{stroke:'#0B0D1E'})));
  inAt(t,A.out,p=>{ctx.save();ctx.translate(540,1170);ctx.rotate(-.12);ctx.globalAlpha=clamp(p);ctx.strokeStyle=K.hot;ctx.lineWidth=12;rr(-260,-80,520,160,20);ctx.stroke();ctx.font='110px Anton';ctx.fillStyle=K.hot;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('MYTH',0,6);ctx.restore();});
  headline(t,'AND NO...',a+.05,{y:300,col:K.hot,fg:'#fff',size:120});}
function sMagnetron(t,a,b){bgDark();inAt(t,a+.05,p=>scaled(300,820,p,()=>{ctx.fillStyle='#64748B';rr(-120,-110,240,220,20);ctx.fill();ctx.fillStyle='#94A3B8';for(let i=0;i<6;i++)rr(-140,-100+i*38,280,14,6),ctx.fill();ctx.font='36px Anton';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('MAGNETRON',0,170);}));
  if(t>A.radio-.2){for(let i=0;i<3;i++)sine(440,720+i*100,560,34,-t*14+i,K.wave,7);}
  inAt(t,A.radio,p=>label(720,1060,'RADIO WAVES',{size:46,col:K.wave,fg:C.navy,a:clamp(p)}));
  inAt(t,A.billion-.6,p=>scaled(540,1250,p,()=>bigText(0,0,'2.45 BILLION / SEC',92,C.gold,{stroke:'#0B0D1E'})));note(540,1350,'2,450 MHz, the usual home-oven frequency (USDA)',{size:26,col:'rgba(255,255,255,.75)'});
  headline(t,'INSIDE THE BOX',a+.05,{y:300,col:C.gold,fg:C.navy,size:110});}
function sMolecule(t,a,b){bgStudio('#E0F2FE','#7DD3FC');const ang=t>A.flipping-.3?Math.sin(t*14)*1.2:Math.sin(t*3)*.2;
  inAt(t,a+.05,p=>scaled(540,800,p,()=>molecule(0,0,200,ang)));sine(90,1080,900,40,-t*14,'#16A34A',7);
  inAt(t,a+.2,p=>label(540,560,'WATER = H₂O',{size:50,col:C.navy,a:clamp(p)}));
  inAt(t,A.magnets-.2,p=>scaled(540,1260,p,()=>label(0,0,'A TINY MAGNET',{size:56,col:K.hot,fg:'#fff'})));
  headline(t,'FLIP. FLIP. FLIP.',a+.05,{y:300,col:'#0369A1',fg:'#fff',size:110});}
function sHeat(t,a,b){bgDark();for(let i=0;i<18;i++){const x=150+(i%6)*156,y=620+Math.floor(i/6)*170;molecule(x+Math.sin(t*20+i)*8,y+Math.cos(t*17+i)*8,46,Math.sin(t*15+i*1.7)*1.4);}
  const hp=clamp(prog(t,A.heat-.2,1.2));ctx.fillStyle='#fff';rr(990,560,40,420,20);ctx.fill();ctx.fillStyle=K.hot;rr(996,980-400*hp,28,400*hp,14);ctx.fill();ctx.beginPath();ctx.arc(1010,1000,40,0,7);ctx.fill();
  inAt(t,A.heat,p=>scaled(540,1180,p,()=>bigText(0,0,'= HEAT',120,K.hot,{stroke:'#fff'})));
  inAt(t,A.fats-.1,p=>label(330,1340,'FATS',{size:48,col:C.gold,fg:C.navy,a:clamp(p)}));inAt(t,A.sugars-.1,p=>label(750,1340,'SUGARS',{size:48,col:C.gold,fg:C.navy,a:clamp(p)}));
  headline(t,'JIGGLE = HEAT',a+.05,{y:300,col:K.hot,fg:'#fff',size:110});}
function sBowl(t,a,b){bgStudio('#F1F5F9','#CBD5E1');inAt(t,a+.05,p=>scaled(540,800,p,()=>bowl(0,0,620,t,{core:0,glow:1})));
  inAt(t,A.glass,p=>scaled(270,1120,p,()=>label(0,0,'GLASS: BARELY REACTS',{size:40,col:K.cold,fg:C.navy})));
  inAt(t,A.food5-.3,p=>scaled(810,1120,p,()=>label(0,0,'FOOD HEATS THE BOWL',{size:40,col:K.hot,fg:'#fff'})));
  note(540,1300,'Microwave-safe glass/ceramic only. No metal.',{size:28});headline(t,'WHY THE BOWL STAYS COOLER',a+.05,{y:300,col:C.navy,fg:'#fff',size:80});}
function sDepth(t,a,b){bgDark();const p=clamp(prog(t,A.middle,2));block(540,860,680,560,p);
  inAt(t,A.centimetre-.2,p2=>{ctx.save();ctx.globalAlpha=clamp(p2);ctx.strokeStyle='#fff';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(200,520);ctx.lineTo(200,600);ctx.stroke();label(330,500,'~1 CM',{size:46,col:C.gold,fg:C.navy});ctx.restore();});
  if(t>A.creep-.3){[[0,-1],[0,1],[-1,0],[1,0]].forEach(([dx,dy])=>{const o=40*Math.sin(t*5);ctx.save();ctx.translate(540+dx*(220-o),860+dy*(170-o));ctx.rotate(Math.atan2(-dy,-dx));ctx.fillStyle=K.warm;ctx.beginPath();ctx.moveTo(30,0);ctx.lineTo(-20,-24);ctx.lineTo(-20,24);ctx.fill();ctx.restore();});}
  inAt(t,A.middle-.2,p2=>label(540,860,'MIDDLE WAITS',{size:46,col:'#fff',fg:C.navy,a:clamp(p2)}));
  inAt(t,A.creep-.2,p2=>scaled(540,1260,p2,()=>label(0,0,'HEAT CREEPS INWARD',{size:52,col:K.warm,fg:C.navy})));headline(t,'WAVES GO SHALLOW',a+.05,{y:300,col:K.warm,fg:C.navy,size:104});}
function sTwist(t,a,b){studio(t,{zoom:1.05,dim:.15});photoHost(t,{x:780,y:780,sc:1.0,enter:a,poses:[[a,'point'],[A.hot-.3,'explain']],exprs:[[a,'suspicious'],[A.hot,'surprised']]});
  inAt(t,A.bounce-.4,p=>scaled(280,760,p,()=>{oven(0,0,440,t,{on:1});ctx.save();ctx.beginPath();rr(-202,-123,299,246,12);ctx.clip();for(let i=0;i<5;i++)for(let j=0;j<4;j++){const hv=(Math.sin(i*1.9)+Math.cos(j*2.3))>0;if(t>A.hot-.2){ctx.fillStyle=hv?'rgba(239,68,68,.75)':'rgba(56,189,248,.6)';ctx.beginPath();ctx.arc(-170+i*62,-90+j*62,22,0,7);ctx.fill();}}
    if(t<A.hot)sine(-200,0,300,40,-t*14,K.wave,5);ctx.restore();}));
  inAt(t,A.hot-.1,p=>label(170,1020,'HOT SPOTS',{size:42,col:K.hot,fg:'#fff',a:clamp(p)}));inAt(t,A.dead-.1,p=>label(400,1020,'DEAD SPOTS',{size:42,col:K.cold,fg:C.navy,a:clamp(p)}));
  headline(t,'THE TWIST',a+.05,{y:280,col:C.red,fg:'#fff',size:110});}
function sSpin(t,a,b){bgDark();const cx=540,cy=840,R=330;for(let i=0;i<6;i++)for(let j=0;j<6;j++){const x=cx-R+i*132+20,y=cy-R+j*132+20;const hv=(Math.sin(i*1.9)+Math.cos(j*2.3))>0;ctx.fillStyle=hv?'rgba(239,68,68,.35)':'rgba(56,189,248,.25)';ctx.beginPath();ctx.arc(x,y,46,0,7);ctx.fill();}
  const rot=t>A.spins-.3?(t-A.spins+.3)*1.6:0;ctx.save();ctx.translate(cx,cy);ctx.rotate(rot);ctx.strokeStyle='rgba(255,255,255,.85)';ctx.lineWidth=8;ctx.beginPath();ctx.arc(0,0,R*.95,0,7);ctx.stroke();ctx.restore();
  const fx=cx+Math.cos(rot)*190,fy=cy+Math.sin(rot)*190;bowl(fx,fy,200,t,{core:0});
  inAt(t,A.spins,p=>scaled(540,1290,p,()=>label(0,0,'THE PLATE SPINS',{size:56,col:C.gold,fg:C.navy})));
  inAt(t,A.drags,p=>note(540,1370,'Food rides through hot and cold spots, so it evens out',{size:28,col:'rgba(255,255,255,.8)',a:clamp(p)}));headline(t,'WHY IT TURNS',a+.05,{y:300,col:K.wave,fg:C.navy,size:110});}
function sTips(t,a,b){bgStudio('#FEF3C7','#FCD34D');inAt(t,a+.05,p=>scaled(300,800,p,()=>{bowl(0,40,300,t,{core:0});spoon(0,-40,260,Math.sin(t*6)*.5);}));
  inAt(t,A.stir-.1,p=>label(300,1060,'STIR HALFWAY',{size:46,col:C.navy,a:clamp(p)}));
  inAt(t,A.stand-.2,p=>scaled(780,800,p,()=>stopwatch(0,0,220,clamp(prog(t,A.stand,2.5)),K.warm,'1 MIN')));
  inAt(t,A.stand+.2,p=>label(780,1060,'LET IT STAND',{size:46,col:K.warm,fg:C.navy,a:clamp(p)}));
  inAt(t,A.spreads-.2,p=>scaled(540,1270,p,()=>label(0,0,'HEAT EVENS OUT',{size:52,col:K.hot,fg:'#fff'})));headline(t,'THE FIX',a+.05,{y:300,col:C.navy,fg:'#fff',size:120});}
function sPayoff(t,a,b){studio(t,{zoom:lerp(1.03,1.1,eIO(prog(t,a,b-a)))});photoHost(t,{x:560,y:740,sc:1.1,enter:a,poses:[[a,'explain'],[A.spinning-.5,'explainWide']],exprs:[[a,'serious'],[A.outside-.2,'happy'],[A.spinning,'smirk']]});
  inAt(t,A.outside-.2,p=>scaled(170,800,p,()=>bowl(0,0,240,t,{core:0,glow:1})));
  if(t<A.outside-.3)headline(t,'NOT INSIDE OUT',a+.05,{y:270,size:100,col:K.hot,fg:'#fff'});else headline(t,'OUTSIDE IN.\nSTIR IT.',A.outside-.3,{y:270,col:C.gold,fg:C.navy,size:96});dust(t,'rgba(255,220,140,.7)',40);}
