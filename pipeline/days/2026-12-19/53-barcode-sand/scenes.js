// ---------- reel 53: the barcode was drawn in sand (Woodland 1948 Miami Beach Morse idea, 500 W bulb, first scan 26 June 1974 gum, laser reflection, check digit, 890 myth) ----------
const K={sand:'#F5D9A0',sand2:'#E9C27A',sea:'#38BDF8',laser:'#FF2D2D',ok:'#22C55E'};
const aw=(w,li,last=0)=>{let r=null;for(const x of WORDS)if(x[3]===li&&norm(x[0])===norm(w)){r=x[1];if(!last)return r;}if(r!==null)return r;console.error('anchor missing',w,li);return LS(li);};
const BARS=[];{let x=0;for(let i=0;i<46;i++){const w=1+Math.floor(rand(i*2.7+.3)*3);BARS.push([x,w,i%2===0]);x+=w;}}const BW=BARS.reduce((s,b)=>s+b[1],0);
function barcode(x,y,w,h,p=1,digits='8 901234 567892',col='#111'){ctx.save();ctx.fillStyle='#fff';rr(x-24,y-24,w+48,h+90,12);ctx.fill();const u=w/BW;
  for(const [bx,bw,dark] of BARS){if(!dark)continue;if(bx/BW>p)break;ctx.fillStyle=col;ctx.fillRect(x+bx*u,y,bw*u,h);}
  if(digits){ctx.fillStyle='#111';ctx.font=`${Math.round(h*.22)}px Montserrat`;ctx.textAlign='center';ctx.fillText(digits,x+w/2,y+h+Math.round(h*.24));}ctx.restore();}
function sandBg(){const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#7DD3FC');g.addColorStop(.28,'#BAE6FD');g.addColorStop(.3,K.sea);g.addColorStop(.38,K.sea);g.addColorStop(.4,K.sand);g.addColorStop(1,K.sand2);ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  for(let i=0;i<60;i++){ctx.fillStyle='rgba(160,110,40,.25)';ctx.beginPath();ctx.arc(rand(i*3.3)*W,780+rand(i*7.1)*1140,3,0,7);ctx.fill();}}
function grooves(x,y,w,h,p){const u=w/BW;for(const [bx,bw,dark] of BARS){if(!dark)continue;const q=clamp((p*BW-bx)/6);if(q<=0)break;ctx.fillStyle='rgba(120,75,20,.55)';rr(x+bx*u,y,bw*u*.8,h*q,bw*u*.4);ctx.fill();ctx.fillStyle='rgba(255,240,200,.6)';ctx.fillRect(x+bx*u+bw*u*.8,y,3,h*q);}}
function bulb(x,y,s,t,on){ctx.save();ctx.translate(x,y);ctx.scale(s,s);if(on){const g=ctx.createRadialGradient(0,-40,10,0,-40,330);g.addColorStop(0,'rgba(255,240,150,.9)');g.addColorStop(1,'rgba(255,240,150,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,-40,330,0,7);ctx.fill();}
  ctx.fillStyle=on?'#FEF08A':'#E5E7EB';ctx.beginPath();ctx.arc(0,-60,150,0,7);ctx.fill();ctx.fillRect(-70,40,140,80);ctx.fillStyle='#64748B';for(let i=0;i<3;i++)rr(-80,120+i*34,160,26,10),ctx.fill();
  ctx.strokeStyle='#B45309';ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(-40,40);ctx.lineTo(-30,-60);ctx.lineTo(-10,-90);ctx.lineTo(10,-60);ctx.lineTo(30,-90);ctx.lineTo(40,40);ctx.stroke();ctx.restore();}
function gumPack(x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle='#FACC15';rr(-220,-80,440,160,18);ctx.fill();ctx.fillStyle='#16A34A';rr(-220,-20,440,40,0);ctx.fill();ctx.fillStyle='#7C2D12';ctx.font='44px Anton';ctx.textAlign='center';ctx.fillText('GUM ×10',-60,-32);barcode(70,-70,120,70,1,'');ctx.restore();}
function laserLine(x0,x1,y,t,a=1){ctx.save();ctx.globalAlpha=a;ctx.shadowColor=K.laser;ctx.shadowBlur=30;ctx.strokeStyle=K.laser;ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(x0,y);ctx.lineTo(x1,y);ctx.stroke();ctx.restore();}
function screenBox(x,y,w,h){ctx.fillStyle='#0F172A';rr(x,y,w,h,22);ctx.fill();ctx.fillStyle='#1E293B';rr(x+20,y+20,w-40,h-40,12);ctx.fill();}
function buildScenes(){A={};
  A.barcode0=aw('barcode',0);A.kitchen0=aw('kitchen',0);A.fingers0=aw('fingers',0);A.sand0=aw('sand',0);
  A.miami1=aw('miami',1);A.year1=aw('eight',1);A.wood1=aw('woodland',1);A.queue1=aw('queues',1);
  A.morse2=aw('morse',2);A.dots2=aw('dots',2);A.sand2=aw('sand',2);A.thin2=aw('thin',2);
  A.brill3=aw('brilliant',3);A.five3=aw('five',3);A.bulb3=aw('bulb',3);A.decades3=aw('decades',3);
  A.lasers4=aw('lasers',4);A.june4=aw('june',4);A.four4=aw('four',4,1);A.gum4=aw('gum',4);
  A.beep5=aw('beep',5);A.laser5=aw('laser',5);A.white5=aw('white',5);A.black5=aw('black',5);
  A.flick6=aw('flicker',6);A.check6=aw('check',6);A.smudge6=aw('smudged',6);A.rej6=aw('rejected',6);
  A.price7=aw('price',7);A.comp7=aw("computer",7);A.up7=aw('up',7);
  A.twist=aw('twist',8);A.made8=aw('made',8);A.gs8=aw('gs1',8);
  A.sand9=aw('sand',9);A.bill9=aw('billions',9);A.day9=aw('day',9);
  buildFromLines([sHook,sMiami,sMorse,sBulb,sFirstScan,sBeep,sDigits,sPrice,sTwist,sPayoff],[1,0,0,0,0,0,0,0,1,1]);}
function sHook(t,a,b){sandBg();grooves(90,880,440,380,clamp(prog(t,A.fingers0-.4,1.6)));
  photoHost(t,{x:820,y:800,sc:.78,poses:[[0,'point'],[A.sand0,'explain']],exprs:[[0,'surprised'],[A.sand0,'excited']]});
  inAt(t,A.kitchen0-.1,p=>scaled(310,680,p,()=>barcode(-150,-60,300,120,1,'')));
  inAt(t,A.sand0-.1,p=>scaled(310,1340,p,()=>label(0,0,'FIRST DRAWN IN SAND',{size:40,col:C.navy,fg:'#fff'})));
  headline(t,'BEFORE THE BEEP',.05,{y:280,size:104,col:C.navy});}
function sMiami(t,a,b){sandBg();const sx=860,sy=330;ctx.fillStyle='#FDE047';ctx.beginPath();ctx.arc(sx,sy+80,70,0,7);ctx.fill();
  ctx.fillStyle='#fff';rr(140,1000,800,40,10);ctx.fill();for(let i=0;i<6;i++){const qx=880-i*120+Math.sin(t*3+i)*4,qy=980;ctx.fillStyle=['#2563EB','#DC2626','#16A34A','#9333EA','#EA580C','#0891B2'][i];ctx.beginPath();ctx.arc(qx,qy-150,32,0,7);ctx.fill();rr(qx-36,qy-112,72,112,20);ctx.fill();}
  inAt(t,A.miami1-.1,p=>scaled(540,560,p,()=>label(0,0,'MIAMI BEACH',{size:56,col:C.navy,fg:'#fff'})));
  inAt(t,A.year1-.3,p=>scaled(540,690,p,()=>bigText(0,0,'1948',120,C.orange,{stroke:'#fff'})));
  inAt(t,A.wood1-.1,p=>scaled(540,1140,p,()=>label(0,0,'STUDENT JOSEPH WOODLAND',{size:40,col:C.gold,fg:C.navy})));
  inAt(t,A.queue1-.1,p=>{scaled(540,1260,p,()=>label(0,0,'GOAL: FASTER QUEUES',{size:44,col:C.red,fg:'#fff'}));stopwatch(200,830,70,(t*.5)%1,C.orange);});
  headline(t,'THE PROBLEM',a+.05,{y:300,col:C.navy,fg:'#fff',size:116});}
function sMorse(t,a,b){sandBg();const code=[1,0,0,1,0,1,1,0,1,0];const st=clamp(prog(t,A.sand2-.3,1.2));
  code.forEach((d,i)=>{const x=150+i*82;inAt(t,A.dots2-.2+i*.06,p=>{ctx.fillStyle='rgba(120,75,20,.75)';const len=lerp(d?60:22,500,st);const w=d?40:18;rr(x-w/2,700,w,len*p,w/2);ctx.fill();});});
  inAt(t,A.morse2-.1,p=>scaled(540,560,p,()=>label(0,0,'MORSE: DOTS + DASHES',{size:48,col:C.navy,fg:'#fff'})));
  inAt(t,A.thin2-.1,p=>scaled(540,1320,p,()=>label(0,0,'THIN + THICK LINES',{size:50,col:C.red,fg:'#fff'})));
  headline(t,'STRETCH THE CODE',a+.05,{y:300,col:C.navy,fg:'#fff',size:104});}
function sBulb(t,a,b){bgDark();bulb(540,900,1.25,t,t>A.five3-.2);
  inAt(t,A.five3-.2,p=>scaled(540,490,p,()=>bigText(0,0,'500 WATTS',100,C.gold,{stroke:C.navy})));
  inAt(t,A.decades3-.1,p=>{scaled(540,1290,p,()=>label(0,0,'DECADES TOO EARLY',{size:52,col:C.red,fg:'#fff'}));hourglass(880,1120,60,t);});
  note(540,1390,'Woodland & Silver patent, 1952; sold for $15,000',{size:26,col:'rgba(255,255,255,.75)'});
  headline(t,'TOO HOT TO WORK',a+.05,{y:300,col:C.gold,fg:C.navy,size:110});}
function sFirstScan(t,a,b){bgStudio('#FEF2F2','#FECACA');gumPack(540,950,1.2);const sw=Math.sin(t*5);if(t>A.lasers4-.1)laserLine(160,920,950+sw*40,t,.9);
  inAt(t,A.lasers4-.1,p=>scaled(540,560,p,()=>label(0,0,'ENTER: LASERS',{size:54,col:K.laser,fg:'#fff'})));
  inAt(t,A.june4-.1,p=>scaled(540,690,p,()=>label(0,0,'26 JUNE 1974',{size:58,col:C.navy,fg:'#fff'})));
  inAt(t,A.gum4-.2,p=>scaled(540,1230,p,()=>label(0,0,'FIRST EVER SCAN: GUM',{size:50,col:C.gold,fg:C.navy})));
  note(540,1330,'A supermarket in Ohio, USA. 10-pack of gum, 67 cents',{size:26});
  headline(t,'BEEP NUMBER ONE',a+.05,{y:300,col:K.laser,fg:'#fff',size:110});}
function sBeep(t,a,b){bgDark();barcode(160,720,760,420,1,'');const lx=160+((t*.7)%1)*760;
  if(t>A.laser5-.2){ctx.save();ctx.shadowColor=K.laser;ctx.shadowBlur=30;ctx.fillStyle='rgba(255,45,45,.85)';ctx.fillRect(lx-4,690,8,480);ctx.restore();}
  inAt(t,A.white5-.1,p=>{ctx.strokeStyle='#FDE68A';ctx.lineWidth=6;for(let k=0;k<3;k++){ctx.beginPath();ctx.moveTo(260+k*240,700);ctx.lineTo(260+k*240+60*p,600-60*p);ctx.stroke();}scaled(330,560,p,()=>label(0,0,'WHITE: BOUNCES',{size:40,col:'#fff',fg:C.navy}));});
  inAt(t,A.black5-.1,p=>scaled(700,1280,p,()=>label(0,0,'BLACK: SWALLOWS',{size:40,col:'#111',fg:'#fff'})));
  headline(t,'THE BEEP',a+.05,{y:300,col:K.laser,fg:'#fff',size:120});}
function sDigits(t,a,b){bgStudio('#F0F9FF','#BAE6FD');barcode(180,600,720,300,1,'');ctx.font='80px Anton';ctx.textAlign='center';
  const D='8901234567892';const n=Math.floor(clamp(prog(t,A.flick6-.1,1.2))*13.99);for(let i=0;i<n;i++){ctx.fillStyle=i===12&&t>A.check6-.1?C.red:C.navy;ctx.fillText(D[i],135+i*68,1080);}
  inAt(t,A.check6-.1,p=>{ctx.strokeStyle=C.red;ctx.lineWidth=8;ctx.beginPath();ctx.arc(951,1052,52*p,0,7);ctx.stroke();scaled(760,1180,p,()=>label(0,0,'CHECK DIGIT',{size:44,col:C.red,fg:'#fff'}));});
  inAt(t,A.smudge6-.1,p=>{ctx.fillStyle='rgba(70,50,30,.45)';ctx.beginPath();ctx.ellipse(400,740,110*p,70*p,.3,0,7);ctx.fill();});
  inAt(t,A.rej6-.1,p=>{cross(300,1250,46,p);scaled(520,1250,p,()=>label(0,0,'REJECTED',{size:44,col:C.navy,fg:'#fff'}));});
  headline(t,'LINES TO NUMBERS',a+.05,{y:300,col:C.navy,fg:'#fff',size:104});}
function sPrice(t,a,b){bgDark();barcode(140,620,380,200,1,'8901234567892');
  inAt(t,A.price7-.1,p=>{scaled(330,960,p,()=>label(0,0,'NO PRICE HERE',{size:42,col:C.red,fg:'#fff'}));});
  inAt(t,A.comp7-.1,p=>{scaled(780,800,p,()=>{screenBox(-200,-150,400,300);ctx.fillStyle='#fff';ctx.font='44px Anton';ctx.textAlign='center';ctx.fillText('BISCUITS',0,-30);ctx.fillStyle=K.ok;ctx.font='70px Anton';ctx.fillText('₹30',0,60);});
    ctx.strokeStyle=C.gold;ctx.lineWidth=8;ctx.setLineDash([20,14]);ctx.beginPath();ctx.moveTo(540,720);ctx.lineTo(570,720);ctx.stroke();ctx.setLineDash([]);});
  inAt(t,A.up7-.1,p=>scaled(540,1230,p,()=>label(0,0,"SHOP'S COMPUTER LOOKS IT UP",{size:42,col:C.gold,fg:C.navy})));
  note(540,1330,'Example item and price',{size:26,col:'rgba(255,255,255,.7)'});
  headline(t,'WHERE IS THE PRICE?',a+.05,{y:300,col:C.gold,fg:C.navy,size:96});}
function sTwist(t,a,b){studio(t,{zoom:1.05,dim:.15});photoHost(t,{x:810,y:780,sc:1.0,enter:a,poses:[[a,'point'],[A.gs8-.3,'explain']],exprs:[[a,'suspicious'],[A.gs8,'smirk']]});
  inAt(t,a+.3,p=>scaled(290,720,p,()=>bigText(0,0,'890…',120,'#fff',{stroke:C.navy})));
  inAt(t,A.made8-.1,p=>{scaled(290,880,p,()=>label(0,0,'MADE IN INDIA?',{size:44,col:'#fff',fg:C.navy}));cross(500,880,34,p);});
  inAt(t,A.gs8-.1,p=>scaled(290,1040,p,()=>label(0,0,'NUMBER FROM GS1 INDIA',{size:36,col:C.gold,fg:C.navy})));
  inAt(t,A.gs8+.4,p=>scaled(290,1150,p,()=>label(0,0,'CHECK THE LABEL',{size:36,col:C.red,fg:'#fff'})));
  headline(t,'THE TWIST',a+.05,{y:280,col:C.red,fg:'#fff',size:110});}
function sPayoff(t,a,b){sandBg();const p=clamp(prog(t,a,1.2));ctx.save();ctx.globalAlpha=1-p;grooves(90,760,440,380,1);ctx.restore();ctx.save();ctx.globalAlpha=p;barcode(90,760,440,300,1,'8901234567892');ctx.restore();
  photoHost(t,{x:820,y:800,sc:1.0,enter:a,poses:[[a,'explain'],[A.bill9-.3,'point']],exprs:[[a,'happy'],[A.bill9,'excited']]});
  inAt(t,A.bill9-.1,p=>scaled(310,1200,p,()=>label(0,0,'BILLIONS OF BEEPS',{size:40,col:K.laser,fg:'#fff'})));
  inAt(t,A.day9-.1,p=>scaled(310,1280,p,()=>label(0,0,'EVERY DAY',{size:40,col:C.navy,fg:'#fff'})));
  headline(t,'SAND TO SCANNER',a+.05,{y:280,col:C.navy,fg:'#fff',size:104});}
