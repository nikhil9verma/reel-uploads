// ---------- reel 58: UPI money debited but friend got nothing (NPCI switch, 15 s response, pending/deemed, status checks, RBI TAT: P2P reversal by T+1, Rs100/day after; P2M T+5) ----------
const aw=(w,li,last=0)=>{let r=null;for(const x of WORDS)if(x[3]===li&&norm(x[0])===norm(w)){r=x[1];if(!last)return r;}if(r!==null)return r;console.error('anchor missing',w,li);return LS(li);};
const G='#16A34A';
function bank(x,y,s,col,lab,{sleep=0,t=0}={}){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle='rgba(0,0,0,.15)';rr(-150,-10,300,30,10);ctx.fill();
  ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(-160,-170);ctx.lineTo(0,-260);ctx.lineTo(160,-170);ctx.closePath();ctx.fill();ctx.fillRect(-150,-170,300,26);
  ctx.fillStyle='#fff';for(let i=0;i<4;i++)ctx.fillRect(-120+i*72,-140,36,120);ctx.fillStyle=col;ctx.fillRect(-160,-20,320,26);
  ctx.fillStyle='#fff';ctx.font='bold 34px Montserrat';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('₹',0,-200);
  if(lab){ctx.fillStyle=C.navy;ctx.font='44px Anton';ctx.fillText(lab,0,60);}
  if(sleep){ctx.globalAlpha=sleep;ctx.fillStyle=C.navy;ctx.font='60px Anton';for(let k=0;k<3;k++){const ph=(t*.8+k/3)%1;ctx.globalAlpha=sleep*(1-ph);ctx.fillText('z',120+ph*80+k*10,-260-ph*140);}}
  ctx.restore();}
function coin(x,y,r,txt='₹500',col=C.gold){ctx.save();ctx.fillStyle=shade(col,-30);ctx.beginPath();ctx.arc(x,y+6,r,0,7);ctx.fill();ctx.fillStyle=col;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();
  ctx.fillStyle=C.navy;ctx.font=`${r*.62}px Anton`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(txt,x,y+2);ctx.restore();}
function phoneMsg(x,y,s,lines,col){phone(x,y,560*s,{});ctx.save();const h=560*s,w=h*.52;ctx.fillStyle='#1B2440';rr(x-w*.42,y-h*.40,w*.84,h*.80,20*s);ctx.fill();ctx.textAlign='center';ctx.textBaseline='middle';lines.forEach(([txt,sz,c],i)=>{ctx.fillStyle=c||'#fff';ctx.font=`${sz*s}px Anton`;ctx.fillText(txt,x,y-60*s+i*90*s);});ctx.restore();}
function arrow(x0,y0,x1,y1,p,col=C.navy,w=12){if(p<=0)return;const x=lerp(x0,x1,p),y=lerp(y0,y1,p);ctx.save();ctx.strokeStyle=col;ctx.fillStyle=col;ctx.lineWidth=w;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x,y);ctx.stroke();
  const a=Math.atan2(y1-y0,x1-x0);ctx.translate(x,y);ctx.rotate(a);ctx.beginPath();ctx.moveTo(10,0);ctx.lineTo(-26,-20);ctx.lineTo(-26,20);ctx.closePath();ctx.fill();ctx.restore();}
function npciBox(x,y,s,glow=0){ctx.save();ctx.translate(x,y);ctx.scale(s,s);if(glow){ctx.shadowColor=C.gold;ctx.shadowBlur=50*glow;}ctx.fillStyle=C.navy;rr(-130,-110,260,220,30);ctx.fill();ctx.shadowBlur=0;
  ctx.fillStyle=C.gold;ctx.font='58px Anton';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('NPCI',0,-20);ctx.fillStyle='#fff';ctx.font='30px Anton';ctx.fillText('UPI SWITCH',0,50);ctx.restore();}
function buildScenes(){A={};
  A.cut0=aw('cut',0);A.nothing0=aw('nothing.',0);A.again0=aw('again',0);
  A.pay1=aw('pay,',1);A.npci1=aw('N',1);A.switch1=aw('switch',1);
  A.debit2=aw('debit',2);A.credit2=aw('credit',2);
  A.fifteen3=aw('fifteen',3);
  A.silent4=aw('silent?',4);A.out4=aw('out.',4);
  A.pending5=aw('pending',5);A.nobody5=aw('Nobody',5);
  A.check6=aw('checking,',6);A.settle6=aw('settle',6);
  A.twist=aw('twist.',7);A.rbi7=aw('R',7);A.next7=aw('next',7);
  A.late8=aw('Late?',8);A.hundred8=aw('hundred',8);A.auto8=aw('Automatically.',8);
  A.shop9=aw('shop',9);A.five9=aw('five',9);
  A.twice10=aw('twice.',10);A.statement10=aw('statement,',10);A.yours10=aw('yours.',10);
  buildFromLines([sHook,sSwitch,sFlow,sTimer,sSilent,sPending,sChecking,sTwist,sComp,sShop,sPayoff],[1,0,0,0,0,0,0,1,0,0,1]);}
function sHook(t,a,b){bgStudio('#FEE2E2','#FECACA');
  inAt(t,a,p=>scaled(270,820,p,()=>phoneMsg(0,0,1,[['YOU',44,'#94A3B8'],['−₹500',90,C.red],['DEBITED',40,'#fff']])));
  photoHost(t,{x:800,y:820,sc:.8,poses:[[0,'shock'],[A.again0-.2,'point']],exprs:[[0,'surprised'],[A.again0-.2,'serious']]});
  inAt(t,A.nothing0-.2,p=>scaled(280,1280,p,()=>label(0,0,'FRIEND GOT ₹0',{size:48,col:C.navy,fg:'#fff'})));
  inAt(t,A.again0-.2,p=>{scaled(540,540,p,()=>label(0,0,"DON'T PAY AGAIN",{size:58,col:C.red,fg:'#fff'}));});
  headline(t,'MONEY GONE?',.05,{y:280,size:110,col:C.red,fg:'#fff'});}
function sSwitch(t,a,b){bgStudio('#E0F2FE','#BAE6FD');phoneMsg(190,880,.75,[['PAY',60,'#fff'],['₹500',70,C.gold]]);phoneMsg(890,880,.75,[['FRIEND',46,'#fff'],['?',90,C.gold]]);
  const g=clamp(prog(t,A.switch1-.2,.5));npciBox(540,880,pop(t,A.npci1-.2,.4)||0.001,g);
  arrow(300,880,420,880,clamp(prog(t,A.pay1,.4)),C.blue);arrow(660,880,780,880,clamp(prog(t,A.switch1,.4)),C.blue);
  inAt(t,A.switch1-.1,p=>scaled(540,1180,p,()=>label(0,0,'THE MIDDLEMAN',{size:48,col:C.navy,fg:'#fff'})));
  headline(t,'WHAT HAPPENS WHEN YOU PAY',a+.05,{y:300,col:C.blue,fg:'#fff',size:72});}
function sFlow(t,a,b){bgStudio('#F1F5F9','#E2E8F0');npciBox(540,620,.7,0);
  bank(250,1150,.9,C.blue,'YOUR BANK');bank(830,1150,.9,G,"FRIEND'S BANK");
  arrow(470,700,300,880,clamp(prog(t,A.debit2-.2,.4)),C.red);arrow(610,700,780,880,clamp(prog(t,A.credit2-.2,.4)),G);
  inAt(t,A.debit2,p=>scaled(250,1300,p,()=>label(0,0,'DEBIT −₹500',{size:42,col:C.red,fg:'#fff'})));
  inAt(t,A.credit2,p=>scaled(830,1300,p,()=>label(0,0,'CREDIT +₹500',{size:42,col:G,fg:'#fff'})));
  headline(t,'TWO STEPS',a+.05,{y:300,col:C.navy,fg:'#fff',size:120});}
function sTimer(t,a,b){bgDark();const f=clamp(prog(t,A.fifteen3-.1,b-A.fifteen3+.1));stopwatch(540,880,300,1-f,C.orange,'');
  counter(540,890,15,15-15*f,t,A.fifteen3-.1,.01,v=>Math.ceil(v)+'s',140,'#fff',{stroke:C.navy});
  inAt(t,A.fifteen3,p=>scaled(540,1320,p,()=>label(0,0,'EACH BANK MUST REPLY',{size:46,col:C.orange,fg:'#fff'})));
  headline(t,'15 SECONDS',a+.05,{y:300,col:C.orange,fg:'#fff',size:130});}
function sSilent(t,a,b){bgDark();const s=clamp(prog(t,A.silent4-.1,.4));bank(780,1050,1,G,"FRIEND'S BANK",{sleep:s,t});
  const cx=lerp(200,480,clamp(prog(t,a,.8)));coin(cx,820,80);if(t>A.out4-.2)inAt(t,A.out4-.2,p=>scaled(300,1240,p,()=>label(0,0,'MONEY ALREADY OUT',{size:44,col:C.red,fg:'#fff'})));
  inAt(t,A.silent4-.1,p=>scaled(780,560,p,()=>bubble(0,0,300,110,'. . .',{size:70})));
  headline(t,'WHAT IF...',a+.05,{y:300,col:C.red,fg:'#fff',size:130});}
function sPending(t,a,b){bgStudio('#FEF3C7','#FDE68A');hourglass(540,920,280,t,C.orange);
  inAt(t,A.pending5-.15,p=>scaled(540,600,p,()=>label(0,0,'⏳ PENDING',{size:76,col:C.navy,fg:C.gold})));
  inAt(t,A.nobody5-.1,p=>scaled(540,1260,p,()=>label(0,0,'CREDITED? NOT CREDITED?',{size:44,col:C.orange,fg:'#fff'})));
  headline(t,'LIMBO',a+.05,{y:300,col:C.orange,fg:'#fff',size:130});}
function sChecking(t,a,b){bgStudio('#E0F2FE','#BAE6FD');npciBox(300,880,.8,.4+.4*Math.sin(t*6));bank(820,1000,.8,G,'');
  for(let k=0;k<3;k++){const s0=A.check6+k*.55;inAt(t,s0,p=>scaled(560,640+k*120,p,()=>label(0,0,'STATUS?',{size:40,col:'#fff',fg:C.navy})));}
  inAt(t,A.settle6,p=>{paper(820,600,220,260,.05,5,null);tick(900,520,50,p);});
  inAt(t,A.settle6,p=>scaled(540,1300,p,()=>label(0,0,'DAILY SETTLEMENT',{size:46,col:C.navy,fg:'#fff'})));
  headline(t,'CHECK, CHECK, CHECK',a+.05,{y:300,col:C.blue,fg:'#fff',size:96});}
function sTwist(t,a,b){studio(t,{zoom:1.05,dim:.15});photoHost(t,{x:800,y:780,sc:1.0,enter:a,poses:[[a,'point'],[A.next7-.3,'explain']],exprs:[[a,'suspicious'],[A.next7,'happy']]});
  inAt(t,A.rbi7-.1,p=>scaled(290,650,p,()=>label(0,0,'RBI RULE',{size:60,col:C.navy,fg:C.gold})));
  inAt(t,A.next7-.2,p=>scaled(290,900,p,()=>bigText(0,0,'T+1',190,G,{stroke:'#fff'})));
  inAt(t,A.next7,p=>scaled(290,1110,p,()=>label(0,0,'BACK BY NEXT DAY',{size:40,col:G,fg:'#fff'})));
  note(540,480,'RBI circular on failed transactions, 20 Sept 2019 (P2P UPI)',{size:26,col:'rgba(255,255,255,.85)'});
  headline(t,'THE TWIST',a+.05,{y:280,col:C.red,fg:'#fff',size:110});}
function sComp(t,a,b){bgStudio('#DCFCE7','#BBF7D0');
  for(let k=0;k<4;k++){const s0=A.hundred8-.1+k*.35;inAt(t,s0,p=>{scaled(210+k*220,780,p,()=>{ctx.fillStyle='#fff';rr(-90,-110,180,220,20);ctx.fill();ctx.fillStyle=C.red;rr(-90,-110,180,50,20);ctx.fill();ctx.fillStyle=C.navy;ctx.font='40px Anton';ctx.textAlign='center';ctx.fillText('DAY '+(k+1),0,10);ctx.fillStyle=G;ctx.font='46px Anton';ctx.fillText('+₹100',0,75);});});}
  counter(540,1080,0,400,t,A.hundred8,1.6,v=>'₹'+Math.round(v/100)*100,150,G,{stroke:'#fff'});
  inAt(t,A.auto8-.1,p=>scaled(540,1300,p,()=>label(0,0,'NO CLAIM NEEDED',{size:50,col:C.navy,fg:'#fff'})));
  note(540,480,'Per day of delay beyond T+1. Credited without a complaint, per RBI rules.',{size:26,col:'rgba(20,40,30,.7)'});
  headline(t,'₹100 A DAY',a+.05,{y:300,col:G,fg:'#fff',size:120});}
function sShop(t,a,b){bgStudio('#FFEDD5','#FED7AA');ctx.save();ctx.translate(540,900);ctx.fillStyle='#fff';ctx.fillRect(-260,-120,520,360);for(let i=0;i<8;i++){ctx.fillStyle=i%2?'#fff':C.orange;ctx.beginPath();ctx.moveTo(-280+i*70,-200);ctx.lineTo(-210+i*70,-200);ctx.lineTo(-210+i*70,-110);ctx.arc(-245+i*70,-110,35,0,Math.PI);ctx.closePath();ctx.fill();}
  ctx.fillStyle=C.navy;rr(-80,-40,160,160,14);ctx.fill();ctx.fillStyle='#fff';for(let i=0;i<5;i++)for(let j=0;j<5;j++)if(rand(i*5+j)>.45)ctx.fillRect(-60+i*24,-20+j*24,20,20);ctx.restore();
  inAt(t,A.five9-.2,p=>scaled(540,1300,p,()=>label(0,0,'SHOP PAYMENT: T+5',{size:56,col:C.orange,fg:'#fff'})));
  headline(t,'PAID A SHOP?',a+.05,{y:300,col:C.orange,fg:'#fff',size:116});}
function sPayoff(t,a,b){bgStudio('#E2E8F0','#CBD5E1');photoHost(t,{x:800,y:800,sc:1.0,enter:a,poses:[[a,'explain'],[A.yours10-.4,'point']],exprs:[[a,'serious'],[A.yours10-.2,'happy']]});
  const items=[["DON'T PAY TWICE",A.twice10-.2],['CHECK STATEMENT',A.statement10-.2],['LATE? ₹100/DAY',A.yours10-.5]];
  items.forEach(([txt,s0],i)=>inAt(t,s0,p=>{scaled(290,640+i*200,p,()=>label(0,0,txt,{size:40,col:i==2?G:C.navy,fg:'#fff'}));}));
  headline(t,'REMEMBER THIS',a+.05,{y:280,col:C.navy,fg:'#fff',size:110});}
