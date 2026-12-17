// ---------- reel 48: the green light on your smartwatch (PPG: blood absorbs green, pulse dips, tattoo/skin/fit twist) ----------
const K={g:'#22C55E',gl:'rgba(34,197,94,',red:'#DC2626',skin:'#C68B59',skinD:'#8D5524',band:'#111827',case:'#334155',ok:'#22C55E',bad:'#EF4444'};
const aw=(w,li,last=0)=>{let r=null;for(const x of WORDS)if(x[3]===li&&norm(x[0])===norm(w)){r=x[1];if(!last)return r;}if(r!==null)return r;console.error('anchor missing',w,li);return LS(li);};
function watchBack(x,y,s,t,on=1){ctx.save();ctx.translate(x,y);ctx.fillStyle=K.band;rr(-s*.3,-s*.9,s*.6,s*1.8,s*.1);ctx.fill();ctx.fillStyle=K.case;rr(-s*.45,-s*.5,s*.9,s,s*.18);ctx.fill();
  ctx.fillStyle='#0F172A';ctx.beginPath();ctx.arc(0,0,s*.34,0,7);ctx.fill();
  const f=on&&(Math.floor(t*10)%2)?1:.35;for(let i=0;i<4;i++){const ang=i*Math.PI/2+.78;ctx.fillStyle=on?`rgba(34,197,94,${f})`:'#14532D';ctx.beginPath();ctx.arc(Math.cos(ang)*s*.18,Math.sin(ang)*s*.18,s*.06,0,7);ctx.fill();
    if(on&&f>.5){const g=ctx.createRadialGradient(Math.cos(ang)*s*.18,Math.sin(ang)*s*.18,2,Math.cos(ang)*s*.18,Math.sin(ang)*s*.18,s*.2);g.addColorStop(0,'rgba(34,197,94,.6)');g.addColorStop(1,'rgba(34,197,94,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(Math.cos(ang)*s*.18,Math.sin(ang)*s*.18,s*.2,0,7);ctx.fill();}}
  ctx.fillStyle='#64748B';ctx.beginPath();ctx.arc(0,0,s*.06,0,7);ctx.fill();ctx.restore();}
function heart(x,y,s,col=K.red){ctx.save();ctx.translate(x,y);ctx.scale(s/100,s/100);ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(0,30);ctx.bezierCurveTo(-60,-10,-40,-60,0,-30);ctx.bezierCurveTo(40,-60,60,-10,0,30);ctx.fill();ctx.restore();}
function skinSlice(x,y,w,h,col,pulse){ctx.save();ctx.fillStyle=col;rr(x,y,w,h,30);ctx.fill();ctx.fillStyle=`rgba(185,28,28,${.55+.35*pulse})`;const vh=h*.18*(1+.45*pulse);rr(x+30,y+h*.6-vh/2,w-60,vh,vh/2);ctx.fill();ctx.restore();}
function pulseWave(x0,x1,y,amp,t,col,lw=8){ctx.save();ctx.strokeStyle=col;ctx.lineWidth=lw;ctx.lineJoin='round';ctx.beginPath();for(let x=x0;x<=x1;x+=4){const ph=((x-x0)/170-t*1.2)%1;const p=ph<0?ph+1:ph;const v=p<.15?-Math.sin(p/.15*Math.PI)*1:p<.3?Math.sin((p-.15)/.15*Math.PI)*.25:0;const yy=y+v*amp;x===x0?ctx.moveTo(x,yy):ctx.lineTo(x,yy);}ctx.stroke();ctx.restore();}
function bpm(t){return 0.5+0.5*Math.cos(t*Math.PI*2*1.2);}
function buildScenes(){A={};
  A.flip0=aw('flip',0);A.green0=aw('green',0);A.blood0=aw('blood',0);
  A.red1=aw('red',1,1);A.green1=aw('green',1);
  A.leds2=aw('shines',2);A.sensor2=aw('sensor',2);A.back2=aw('back',2);
  A.beat3=aw('heartbeat',3);A.more3=aw('more',3,1);A.less3=aw('less',3);
  A.between4=aw('between',4);A.comes4=aw('comes',4);
  A.flash5=aw('flashes',5);A.dips5=aw('dips',5);A.rate5=aw('rate',5);
  A.twist=aw('twist',6);A.strap6=aw('strap',6);A.move6=aw('movement',6);A.tattoo6=aw('tattoo',6);
  A.studies7=aw('studies',7);A.darker7=aw('darker',7);A.melanin7=aw('melanin',7);
  A.snug8=aw('snug',8);A.bone8=aw('bone',8);A.still8=aw('still',8);
  A.decor9=aw('decoration',9);A.flash9=aw('flash',9);
  buildFromLines([sHook,sColour,sLed,sBeat,sBetween,sCount,sTwist,sSkin,sTips,sPayoff],[1,0,0,0,0,0,1,0,0,1]);}
function sHook(t,a,b){bgDark();const fl=clamp(prog(t,A.flip0-.1,.5));ctx.save();ctx.translate(300,900);ctx.scale(Math.abs(Math.cos(fl*Math.PI))||.02,1);ctx.translate(-300,-900);
  if(fl<.5){ctx.fillStyle=K.band;rr(210,500,180,800,30);ctx.fill();ctx.fillStyle=K.case;rr(165,750,270,300,50);ctx.fill();ctx.fillStyle='#000';rr(185,770,230,260,40);ctx.fill();ctx.fillStyle='#fff';ctx.font='70px Anton';ctx.textAlign='center';ctx.fillText('10:09',300,920);}
  else watchBack(300,900,300,t,1);ctx.restore();
  photoHost(t,{x:850,y:780,sc:.78,poses:[[0,'point'],[A.blood0-.3,'shock']],exprs:[[0,'happy'],[A.blood0,'surprised']]});
  inAt(t,A.green0-.1,p=>scaled(300,1200,p,()=>label(0,0,'FLASHING GREEN',{size:46,col:K.g,fg:'#fff'})));
  inAt(t,A.blood0-.1,p=>scaled(540,1360,p,()=>bigText(0,0,'WATCHING YOUR BLOOD',76,K.red,{stroke:'#fff'})));
  headline(t,'FLIP IT OVER',.05,{y:280,size:116,col:C.navy});}
function sColour(t,a,b){bgStudio('#FEF2F2','#FECACA');ctx.fillStyle=K.red;ctx.beginPath();ctx.ellipse(540,950,190,150,0,0,7);ctx.fill();
  const pr=clamp(prog(t,A.red1-.3,.6)),pg=clamp(prog(t,A.green1-.3,.6));
  if(pr>0){ctx.strokeStyle='#EF4444';ctx.lineWidth=14;ctx.globalAlpha=pr;ctx.beginPath();ctx.moveTo(100,700);ctx.lineTo(420,860);ctx.lineTo(160,1040);ctx.stroke();ctx.globalAlpha=1;}
  if(pg>0){ctx.strokeStyle=K.g;ctx.lineWidth=14;ctx.globalAlpha=pg;ctx.beginPath();ctx.moveTo(980,700);ctx.lineTo(980-430*Math.min(1,pg*1.2),920);ctx.stroke();ctx.globalAlpha=1;}
  inAt(t,A.red1-.1,p=>scaled(250,620,p,()=>label(0,0,'RED BOUNCES OFF',{size:42,col:'#EF4444',fg:'#fff'})));
  inAt(t,A.green1-.1,p=>scaled(800,620,p,()=>label(0,0,'GREEN SOAKED UP',{size:42,col:K.g,fg:'#fff'})));
  ctx.fillStyle='#fff';ctx.font='64px Anton';ctx.textAlign='center';ctx.fillText('BLOOD',540,975);
  headline(t,'WHY GREEN?',a+.05,{y:300,col:K.red,fg:'#fff',size:120});}
function sLed(t,a,b){bgDark();skinSlice(120,820,840,520,K.skin,bpm(t));ctx.fillStyle=K.case;rr(260,640,560,180,40);ctx.fill();
  if(t>A.leds2-.2){for(let i=0;i<5;i++){const ph=(t*1.6+i/5)%1;ctx.fillStyle=K.gl+(1-ph)+')';ctx.beginPath();ctx.arc(400,820+ph*300,10,0,7);ctx.fill();}ctx.fillStyle=K.g;ctx.beginPath();ctx.arc(400,800,22,0,7);ctx.fill();}
  if(t>A.sensor2-.2){for(let i=0;i<5;i++){const ph=(t*1.6+i/5)%1;ctx.fillStyle=K.gl+(.3+.6*ph)+')';ctx.beginPath();ctx.arc(680,1120-ph*300,8,0,7);ctx.fill();}ctx.fillStyle='#94A3B8';rr(650,780,60,40,8);ctx.fill();}
  inAt(t,A.leds2-.1,p=>scaled(330,560,p,()=>label(0,0,'GREEN LEDs',{size:46,col:K.g,fg:'#fff'})));
  inAt(t,A.sensor2-.1,p=>scaled(760,560,p,()=>label(0,0,'LIGHT SENSOR',{size:46,col:'#94A3B8',fg:C.navy})));
  inAt(t,A.back2-.2,p=>scaled(540,1420,p,()=>label(0,0,'MEASURES WHAT BOUNCES BACK',{size:40,col:'#fff',fg:C.navy})));
  headline(t,'SHINE AND CATCH',a+.05,{y:300,col:K.g,fg:'#fff',size:110});}
function sBeat(t,a,b){bgStudio('#FFF1F2','#FECDD3');const pu=bpm(t-a);heart(540,700,lerp(150,210,pu));skinSlice(120,900,840,380,K.skin,pu);
  ctx.fillStyle=K.gl+(.9-.6*pu)+')';ctx.beginPath();ctx.arc(540,1380,40+30*(1-pu),0,7);ctx.fill();
  inAt(t,A.beat3-.1,p=>scaled(540,520,p,()=>label(0,0,'HEARTBEAT = BLOOD RUSH',{size:44,col:K.red,fg:'#fff'})));
  inAt(t,A.less3-.1,p=>scaled(800,1380,p,()=>label(0,0,'LESS GREEN BACK',{size:40,col:C.navy,fg:'#fff'})));
  headline(t,'THUMP',a+.05,{y:300,col:K.red,fg:'#fff',size:130});}
function sBetween(t,a,b){bgStudio('#F0FDF4','#BBF7D0');heart(540,700,140,'#FCA5A5');skinSlice(120,900,840,380,K.skin,0);
  ctx.fillStyle=K.gl+'.95)';ctx.beginPath();ctx.arc(540,1380,75,0,7);ctx.fill();
  inAt(t,A.between4-.1,p=>scaled(540,520,p,()=>label(0,0,'BETWEEN BEATS',{size:48,col:C.navy,fg:'#fff'})));
  inAt(t,A.comes4-.1,p=>scaled(820,1380,p,()=>label(0,0,'MORE LIGHT BACK',{size:40,col:K.g,fg:'#fff'})));
  headline(t,'RELAX',a+.05,{y:300,col:'#15803D',fg:'#fff',size:130});}
function sCount(t,a,b){bgDark();ctx.fillStyle='#0F172A';rr(90,600,900,520,30);ctx.fill();pulseWave(130,950,860,180,t,K.g,10);
  if(t>A.dips5-.2){for(let i=0;i<5;i++){const x=130+((i*170+ (t*1.2*170))%820);ctx.fillStyle=C.gold;ctx.beginPath();ctx.arc(x,700,10,0,7);ctx.fill();}}
  inAt(t,A.flash5-.1,p=>scaled(540,560,p,()=>label(0,0,'MANY FLASHES A SECOND',{size:44,col:K.g,fg:'#fff'})));
  inAt(t,A.rate5-.3,p=>scaled(540,1260,p,()=>{heart(-170,0,110);bigText(70,30,'72 BPM',110,'#fff',{stroke:K.red});}));
  note(540,1400,'Heart rate shown is an example',{size:26,col:'rgba(255,255,255,.75)'});
  headline(t,'COUNT THE DIPS',a+.05,{y:300,col:C.gold,fg:C.navy,size:112});}
function sTwist(t,a,b){studio(t,{zoom:1.05,dim:.15});photoHost(t,{x:810,y:780,sc:1.0,enter:a,poses:[[a,'point'],[A.tattoo6-.3,'shrug']],exprs:[[a,'suspicious'],[A.tattoo6,'surprised']]});
  [['LOOSE STRAP',A.strap6],['LOTS OF MOVEMENT',A.move6],['WRIST TATTOO',A.tattoo6]].forEach((r,i)=>inAt(t,r[1]-.1,p=>scaled(290,760+i*150,p,()=>label(0,0,r[0],{size:44,col:i===2?C.red:'#fff',fg:i===2?'#fff':C.navy}))));
  headline(t,'THE TWIST',a+.05,{y:280,col:C.red,fg:'#fff',size:110});}
function sSkin(t,a,b){bgStudio('#F8FAFC','#E2E8F0');skinSlice(110,640,400,560,'#E0AC69',bpm(t));skinSlice(570,640,400,560,K.skinD,bpm(t));
  [[310,K.gl+'.9)'],[770,K.gl+(t>A.melanin7?'.35)':'.9)')]].forEach(([x,c])=>{ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,1290,50,0,7);ctx.fill();});
  inAt(t,A.darker7-.1,p=>scaled(770,580,p,()=>label(0,0,'DARKER SKIN',{size:42,col:C.navy,fg:'#fff'})));
  inAt(t,A.melanin7-.1,p=>scaled(770,1400,p,()=>label(0,0,'MELANIN ABSORBS GREEN',{size:36,col:K.bad,fg:'#fff'})));
  note(540,1450,'Studies: weaker signal / fewer readings; varies by device',{size:26,col:'rgba(15,27,45,.8)'});
  headline(t,'WHAT STUDIES FOUND',a+.05,{y:300,col:C.navy,fg:'#fff',size:96});}
function sTips(t,a,b){bgStudio('#ECFEFF','#A5F3FC');ctx.fillStyle='#E0AC69';rr(80,820,920,260,130);ctx.fill();ctx.fillStyle='#C68B59';ctx.beginPath();ctx.arc(560,950,46,0,7);ctx.fill();
  const m=eIO(clamp(prog(t,A.bone8-.5,.8)));const wx=lerp(560,330,m);ctx.fillStyle=K.band;rr(wx-70,740,140,420,30);ctx.fill();ctx.fillStyle=K.case;rr(wx-100,860,200,180,40);ctx.fill();
  inAt(t,A.snug8-.1,p=>scaled(300,620,p,()=>label(0,0,'SNUG',{size:56,col:K.ok,fg:'#fff'})));
  inAt(t,A.bone8-.1,p=>scaled(700,620,p,()=>label(0,0,'ABOVE WRIST BONE',{size:44,col:C.navy,fg:'#fff'})));
  inAt(t,A.still8-.1,p=>scaled(540,1300,p,()=>bigText(0,0,'KEEP STILL',96,'#0E7490',{stroke:'#fff'})));
  headline(t,'WEAR IT RIGHT',a+.05,{y:300,col:'#0E7490',fg:'#fff',size:112});}
function sPayoff(t,a,b){studio(t,{zoom:lerp(1.03,1.1,eIO(prog(t,a,b-a)))});photoHost(t,{x:800,y:760,sc:1.05,enter:a,poses:[[a,'explain'],[A.flash9-.4,'point']],exprs:[[a,'happy'],[A.flash9,'smirk']]});
  watchBack(280,880,260,t,1);
  inAt(t,A.decor9-.1,p=>scaled(280,540,p,()=>label(0,0,'NOT DECORATION',{size:44,col:'#fff',fg:C.navy})));
  inAt(t,A.flash9-.1,p=>{scaled(280,1180,p,()=>label(0,0,'COUNTS EVERY BEAT',{size:48,col:K.g,fg:'#fff'}));});
  headline(t,'IT COUNTS YOU',a+.05,{y:280,col:K.g,fg:'#fff',size:112});dust(t,'rgba(255,255,255,.6)',30);}
