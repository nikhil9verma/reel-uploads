// ---------- reel 37: how noise-cancelling earbuds delete the bus engine (anti-noise) ----------
const K={noise:'#F43F5E',anti:'#38BDF8',sum:'#22C55E',bud:'#F8FAFC',budD:'#CBD5E1',bus:'#F59E0B',skin:'#E8B48A',skinD:'#C98B5A'};
const aw=(w,li,last=0)=>{let r=null;for(const x of WORDS)if(x[3]===li&&norm(x[0])===norm(w)){r=x[1];if(!last)return r;}if(r!==null)return r;console.error('anchor missing',w,li);return LS(li);};
function wave(x,y,w,amp,cyc,ph,col,lw=10,a=1){ctx.save();ctx.globalAlpha=a;ctx.strokeStyle=col;ctx.lineWidth=lw;ctx.lineCap='round';ctx.beginPath();
  for(let i=0;i<=120;i++){const xx=x+w*i/120,yy=y+amp*Math.sin(i/120*cyc*Math.PI*2+ph);i?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy);}ctx.stroke();ctx.restore();}
function bud(x,y,s,{mics=0,inner=0,glow=0}={}){ctx.save();ctx.translate(x,y);if(glow){ctx.shadowColor=K.anti;ctx.shadowBlur=50*glow;}
  ctx.fillStyle=K.bud;ctx.beginPath();ctx.ellipse(0,0,s*.55,s*.48,0,0,7);ctx.fill();ctx.shadowBlur=0;ctx.fillStyle=K.budD;rr(-s*.16,s*.2,s*.32,s*.9,s*.16);ctx.fill();
  ctx.fillStyle='#94A3B8';ctx.beginPath();ctx.ellipse(-s*.5,0,s*.16,s*.22,0,0,7);ctx.fill();
  if(mics){ctx.fillStyle=K.noise;[[s*.25,-s*.3],[s*.1,s*.95]].forEach(([mx,my])=>{ctx.beginPath();ctx.arc(mx,my,s*.06,0,7);ctx.fill();});}
  if(inner){ctx.fillStyle=K.sum;ctx.beginPath();ctx.arc(-s*.55,0,s*.07,0,7);ctx.fill();}ctx.restore();}
function bus(x,y,s,shk=0){ctx.save();ctx.translate(x+Math.sin(shk*40)*4*(shk>0),y);ctx.fillStyle='#DC2626';rr(-s,-s*.45,s*2,s*.8,s*.12);ctx.fill();ctx.fillStyle='#BFDBFE';for(let i=0;i<5;i++)rr(-s*.9+i*s*.36,-s*.35,s*.28,s*.28,s*.04),ctx.fill();
  ctx.fillStyle='#111827';[-s*.6,s*.6].forEach(wx=>{ctx.beginPath();ctx.arc(wx,s*.35,s*.16,0,7);ctx.fill();});ctx.fillStyle=K.bus;rr(-s*.95,s*.02,s*1.9,s*.08,4);ctx.fill();ctx.restore();}
function earHead(x,y,s){ctx.save();ctx.translate(x,y);ctx.fillStyle=K.skin;ctx.beginPath();ctx.ellipse(0,0,s*.55,s,0,0,7);ctx.fill();ctx.strokeStyle=K.skinD;ctx.lineWidth=s*.09;ctx.beginPath();ctx.arc(-s*.05,-s*.15,s*.33,-1.2,2.3);ctx.stroke();ctx.restore();}
function buildScenes(){A={};
  A.press=aw('press',0);A.vanishes=aw('vanishes',0);A.block=aw('block',0);A.fought=aw('fought',0);
  A.second=aw('second',1);A.never=aw('never',1);A.mics=aw('microphones',2);A.outside=aw('outside',2);A.noise2=aw('noise',2);
  A.push3=aw('pushing',3);A.pull3=aw('pulling',3);A.wave3=aw('wave',3);A.chip=aw('chip',4);A.opposite=aw('opposite',4);A.pulls=aw('pulls',4);
  A.plus=aw('plus',5);A.nothing=aw('nothing',5);A.cancel=aw('cancel',5);A.inside=aw('inside',6);A.left=aw("what's",6);A.nonstop=aw('nonstop',6);
  A.twist=aw('twist',7);A.deep=aw('deep',7);A.engines=aw('engines',7);A.hum=aw('hum',7);
  A.horn=aw('horn',8);A.mummy=aw('mummy',8);A.fast=aw('fast',8);A.tip=aw('tip',8);A.blocks=aw('blocks',8);
  A.silent=aw('silent',9);A.silence=aw('silence',9);A.fighting=aw('fighting',9);
  buildFromLines([sHook,sSecret,sMics,sWave,sOpposite,sCancel,sLoop,sTwist,sHorn,sPayoff],[1,0,0,0,0,0,0,1,0,1]);}
function sHook(t,a,b){studio(t,{zoom:lerp(1.12,1.03,eIO(prog(t,a,b-a))),dim:.15});
  photoHost(t,{x:800,y:800,sc:.98,poses:[[0,'explain'],[A.block-.3,'fist']],exprs:[[0,'suspicious'],[A.vanishes,'surprised'],[A.fought,'smirk']]});
  const on=t>A.press;bus(290,1180,170,on?0:t);const amp=on?lerp(70,0,clamp(prog(t,A.press,1.2))):70;
  for(let i=0;i<3;i++)wave(110,760+i*90,380,amp*(1-i*.2),3+i,t*9+i,K.noise,8,.9*amp/70);
  inAt(t,A.press-.1,p=>scaled(300,560,p,()=>bud(0,0,110,{glow:on?1:0})));
  inAt(t,A.fought-.1,p=>scaled(300,1360,p,()=>label(0,0,'THEY FOUGHT IT',{size:50,col:K.anti,fg:C.navy})));
  headline(t,t<A.vanishes?'ENGINE ROAR...':'...JUST GONE?',.05,{y:280,size:104,col:C.navy});dust(t);}
function sSecret(t,a,b){bgDark();earHead(300,880,260);bud(470,860,120,{glow:.6+.4*Math.sin(t*6)});
  if(t>A.second-.2){for(let i=0;i<3;i++)wave(540,700+i*120,420,40,4,-t*10+i,K.anti,7,.35+.2*Math.sin(t*3+i));}
  inAt(t,A.second-.1,p=>scaled(760,1220,p,()=>label(0,0,'A SECOND SOUND',{size:54,col:K.anti,fg:C.navy})));
  inAt(t,A.never-.1,p=>scaled(760,1320,p,()=>{ctx.fillStyle='#fff';ctx.font='600 36px Mont';ctx.textAlign='center';ctx.fillText('...that you never hear',0,0);}));
  headline(t,'PLAYING RIGHT NOW',a+.05,{y:300,col:K.anti,fg:C.navy,size:104});}
function sMics(t,a,b){bgStudio('#E0F2FE','#7DD3FC');const z=eIO(clamp(prog(t,a,.8)));scaled(560,900,lerp(.7,1,z),()=>bud(0,0,330,{mics:t>A.mics-.2?1:0}));
  for(let i=0;i<3;i++)wave(90,600+i*70,300,26,3,t*8+i,K.noise,7,.85);
  inAt(t,A.mics-.1,p=>{ctx.save();ctx.strokeStyle=K.noise;ctx.lineWidth=8;ctx.beginPath();ctx.arc(560+82,900-99,60*p,0,7);ctx.stroke();ctx.restore();});
  inAt(t,A.outside-.1,p=>scaled(540,1340,p,()=>label(0,0,'OUTSIDE MICS',{size:58,col:K.noise,fg:'#fff'})));
  inAt(t,A.noise2-.2,p=>scaled(250,520,p,()=>label(0,0,'NOISE',{size:44,col:C.navy,fg:'#fff'})));
  headline(t,'STEP 1: LISTEN',a+.05,{y:300,col:C.navy,fg:'#fff',size:112});}
function sWave(t,a,b){bgDark();const ph=t*4;
  for(let c=0;c<26;c++)for(let r=0;r<6;r++){const bx=110+c*33,dx=Math.sin(c*.5-ph)*14;ctx.fillStyle='rgba(255,255,255,.55)';ctx.beginPath();ctx.arc(bx+dx,620+r*40,6,0,7);ctx.fill();}
  inAt(t,A.wave3-.4,p=>wave(110,1080,860,110*p,2.5,-ph,K.noise,12));
  inAt(t,A.push3-.1,p=>scaled(300,1300,p,()=>label(0,0,'PUSH',{size:54,col:K.noise,fg:'#fff'})));
  inAt(t,A.pull3-.1,p=>scaled(780,1300,p,()=>label(0,0,'PULL',{size:54,col:'#fff',fg:C.navy})));
  note(540,900,'air squeezed and stretched',{size:30,col:'rgba(255,255,255,.7)'});
  headline(t,'SOUND = AIR WAVE',a+.05,{y:300,col:K.noise,fg:'#fff',size:108});}
function sOpposite(t,a,b){bgDark();const ph=t*4;wave(110,700,860,100,2.5,-ph,K.noise,12);
  inAt(t,A.chip-.1,p=>scaled(540,900,p,()=>{chip(0,0,100,K.anti);ctx.fillStyle='#fff';ctx.font='800 34px Anton';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('ANC',0,0);}));
  inAt(t,A.opposite-.2,p=>wave(110,1120,860,100*p,2.5,-ph+Math.PI,K.anti,12));
  label(200,560,'NOISE',{size:40,col:K.noise,fg:'#fff'});inAt(t,A.opposite,p=>scaled(240,1290,p,()=>label(0,0,'ANTI-NOISE',{size:44,col:K.anti,fg:C.navy})));
  inAt(t,A.pulls-.1,p=>scaled(760,1290,p,()=>label(0,0,'FLIPPED',{size:44,col:C.gold,fg:C.navy})));
  headline(t,'THE EXACT OPPOSITE',a+.05,{y:300,col:K.anti,fg:C.navy,size:96});}
function sCancel(t,a,b){bgStudio('#DCFCE7','#86EFAC');const ph=t*4;const m=eIO(clamp(prog(t,A.cancel-.3,1)));
  wave(110,lerp(640,960,m),860,90,2.5,-ph,K.noise,10,1-m*.6);wave(110,lerp(1280,960,m),860,90,2.5,-ph+Math.PI,K.anti,10,1-m*.6);
  inAt(t,A.cancel,p=>wave(110,960,860,4,2.5,0,K.sum,14,p));
  inAt(t,A.nothing-.1,p=>scaled(540,1380,p,()=>bigText(0,0,'PUSH + PULL = 0',84,'#166534',{stroke:'#fff'})));
  headline(t,'CANCELLED',a+.05,{y:300,col:'#166534',fg:'#fff',size:120});}
function sLoop(t,a,b){bgDark();bud(540,880,300,{inner:1,mics:1});
  inAt(t,A.inside-.1,p=>{ctx.save();ctx.strokeStyle=K.sum;ctx.lineWidth=8;ctx.beginPath();ctx.arc(540-165,880,55*p,0,7);ctx.stroke();ctx.restore();label(300,600,'INSIDE MIC',{size:44,col:K.sum,fg:C.navy,a:clamp(p)});});
  if(t>A.left-.2){ctx.save();ctx.strokeStyle=C.gold;ctx.lineWidth=9;ctx.lineCap='round';const r=250,s0=t*5;ctx.beginPath();ctx.arc(540,880,r,s0,s0+4.6);ctx.stroke();ctx.restore();}
  inAt(t,A.left,p=>scaled(800,560,p,()=>label(0,0,'CHECK',{size:42,col:C.gold,fg:C.navy})));inAt(t,A.left+.5,p=>scaled(820,1220,p,()=>label(0,0,'CORRECT',{size:42,col:C.gold,fg:C.navy})));
  inAt(t,A.nonstop-.1,p=>scaled(540,1340,p,()=>bigText(0,0,'NONSTOP',90,C.gold,{stroke:C.navy})));
  headline(t,'CHECK & FIX',a+.05,{y:300,col:K.sum,fg:C.navy,size:112});}
function sTwist(t,a,b){studio(t,{zoom:1.05,dim:.15});photoHost(t,{x:800,y:780,sc:1.0,enter:a,poses:[[a,'point'],[A.deep-.3,'explain']],exprs:[[a,'suspicious'],[A.deep,'happy']]});
  inAt(t,A.deep-.1,p=>{wave(90,650,400,60,1.5,-t*3,K.noise,10,p);label(290,760,'DEEP + STEADY',{size:40,col:C.navy,fg:'#fff',a:clamp(p)});});
  inAt(t,A.engines-.1,p=>{scaled(230,960,p,()=>label(0,0,'ENGINE',{size:42,col:K.sum,fg:C.navy}));tick(390,960,40,clamp(p));});
  inAt(t,A.hum-.1,p=>{scaled(230,1080,p,()=>label(0,0,'AC HUM',{size:42,col:K.sum,fg:C.navy}));tick(390,1080,40,clamp(p));});
  headline(t,'THE TWIST',a+.05,{y:280,col:C.red,fg:'#fff',size:110});}
function sHorn(t,a,b){bgDark();earHead(860,900,220);scaled(700,880,1,()=>{ctx.scale(-1,1);bud(0,0,100);});
  inAt(t,A.horn-.1,p=>{wave(90,700,560,40*p,14,-t*30,K.noise,7);scaled(230,600,p,()=>label(0,0,'HORN!',{size:52,col:K.noise,fg:'#fff'}));});
  inAt(t,A.mummy-.1,p=>bubble(300,960,330,110,'BETA, KHANA!',{size:46,a:clamp(p)}));
  inAt(t,A.fast-.1,p=>scaled(330,1140,p,()=>label(0,0,'TOO FAST TO CANCEL',{size:40,col:C.gold,fg:C.navy})));
  inAt(t,A.tip-.1,p=>{ctx.save();ctx.strokeStyle=K.sum;ctx.lineWidth=8;ctx.beginPath();ctx.arc(640,880,70*p,0,7);ctx.stroke();ctx.restore();});
  inAt(t,A.blocks-.1,p=>scaled(700,1300,p,()=>label(0,0,'EAR TIP SEAL BLOCKS IT',{size:44,col:K.sum,fg:C.navy})));
  headline(t,'SUDDEN SOUNDS SLIP IN',a+.05,{y:300,col:K.noise,fg:'#fff',size:92});}
function sPayoff(t,a,b){studio(t,{zoom:lerp(1.03,1.1,eIO(prog(t,a,b-a)))});photoHost(t,{x:780,y:760,sc:1.05,enter:a,poses:[[a,'explain'],[A.fighting-.4,'explainWide']],exprs:[[a,'happy'],[A.fighting,'smirk']]});
  const ph=t*4;wave(80,700,420,60,2,-ph,K.noise,9,.9);wave(80,700,420,60,2,-ph+Math.PI,K.anti,9,.9);inAt(t,A.silence,p=>wave(80,880,420,3,2,0,K.sum,12,p));
  inAt(t,A.fighting-.1,p=>scaled(290,1060,p,()=>label(0,0,'SOUND VS SOUND',{size:46,col:C.gold,fg:C.navy})));
  headline(t,'NOT SILENCE',a+.05,{y:280,col:C.gold,fg:C.navy,size:110});dust(t,'rgba(255,220,140,.7)',40);}
