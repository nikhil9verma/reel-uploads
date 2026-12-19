// ---------- reel 52: why your ATM PIN has 4 digits (Shepherd-Barron 1965 idea, Enfield 27 June 1967, C-14 cheque, encrypting PIN pad, HSM, India 1987) ----------
const K={atm:'#1E3A5F',key:'#E2E8F0',green:'#22C55E',cyan:'#22D3EE',purple:'#A78BFA'};
const aw=(w,li,last=0)=>{let r=null;for(const x of WORDS)if(x[3]===li&&norm(x[0])===norm(w)){r=x[1];if(!last)return r;}if(r!==null)return r;console.error('anchor missing',w,li);return LS(li);};
function keypad(x,y,s,lit=-1,cover=0){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle='#334155';rr(-150,-200,300,400,30);ctx.fill();
  for(let r=0;r<4;r++)for(let c=0;c<3;c++){const i=r*3+c;ctx.fillStyle=i===lit?C.gold:K.key;rr(-120+c*85,-170+r*92,70,74,14);ctx.fill();ctx.fillStyle=C.navy;ctx.font='40px Anton';ctx.textAlign='center';ctx.fillText('123456789*0#'[i],-85+c*85,-118+r*92);}
  if(cover>0){ctx.globalAlpha=cover;ctx.fillStyle='#C68642';ctx.beginPath();ctx.ellipse(0,-40,175,120,-.2,0,7);ctx.fill();ctx.fillStyle='#B07338';for(let f=0;f<4;f++){rr(-150+f*70,-170,58,120,28);ctx.fill();}}
  ctx.restore();}
function pinDots(x,y,n,filled,col=C.navy,size=60){for(let i=0;i<n;i++){const px=x+(i-(n-1)/2)*size*1.6;ctx.strokeStyle=col;ctx.lineWidth=6;ctx.beginPath();ctx.arc(px,y,size*.45,0,7);ctx.stroke();if(i<filled){ctx.fillStyle=col;ctx.beginPath();ctx.arc(px,y,size*.3,0,7);ctx.fill();}}}
function atmBox(x,y,s,screenTxt=''){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle=K.atm;rr(-170,-300,340,600,26);ctx.fill();ctx.fillStyle='#0EA5E9';rr(-130,-260,260,170,12);ctx.fill();
  ctx.fillStyle='#fff';ctx.font='40px Anton';ctx.textAlign='center';ctx.fillText(screenTxt,0,-160);ctx.fillStyle='#0F172A';rr(-110,-60,220,14,7);ctx.fill();
  for(let r=0;r<4;r++)for(let c=0;c<3;c++){ctx.fillStyle=K.key;rr(-80+c*56,-20+r*48,44,38,8);ctx.fill();}ctx.fillStyle='#0F172A';rr(-120,200,240,22,10);ctx.fill();ctx.restore();}
function bankBuilding(x,y,s,col='#F8FAFC'){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(-220,-140);ctx.lineTo(0,-260);ctx.lineTo(220,-140);ctx.fill();ctx.fillRect(-220,-130,440,30);
  for(let i=0;i<5;i++)ctx.fillRect(-190+i*90,-90,40,240);ctx.fillRect(-230,150,460,40);ctx.fillStyle=C.navy;ctx.font='38px Anton';ctx.textAlign='center';ctx.fillText('BANK',0,-155);ctx.restore();}
function clockFace(x,y,r,h,m){ctx.save();ctx.translate(x,y);ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fill();ctx.strokeStyle=C.navy;ctx.lineWidth=r*.08;ctx.stroke();
  for(let i=0;i<12;i++){const a=i/12*Math.PI*2;ctx.beginPath();ctx.moveTo(Math.sin(a)*r*.8,-Math.cos(a)*r*.8);ctx.lineTo(Math.sin(a)*r*.9,-Math.cos(a)*r*.9);ctx.stroke();}
  const ha=(h%12+m/60)/12*Math.PI*2,ma=m/60*Math.PI*2;ctx.lineCap='round';ctx.lineWidth=r*.09;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.sin(ha)*r*.5,-Math.cos(ha)*r*.5);ctx.stroke();
  ctx.strokeStyle=C.red;ctx.lineWidth=r*.06;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.sin(ma)*r*.78,-Math.cos(ma)*r*.78);ctx.stroke();ctx.restore();}
function radSym(x,y,r,t){ctx.save();ctx.translate(x,y);ctx.rotate(t*.6);ctx.fillStyle='#FACC15';ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fill();ctx.fillStyle='#111';
  for(let k=0;k<3;k++){const a=k*Math.PI*2/3;ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,r*.85,a-.5,a+.5);ctx.fill();}ctx.fillStyle='#FACC15';ctx.beginPath();ctx.arc(0,0,r*.24,0,7);ctx.fill();ctx.fillStyle='#111';ctx.beginPath();ctx.arc(0,0,r*.16,0,7);ctx.fill();ctx.restore();}
function vault(x,y,s,t,spin=0){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle='#475569';rr(-150,-150,300,300,30);ctx.fill();ctx.fillStyle='#94A3B8';ctx.beginPath();ctx.arc(0,0,100,0,7);ctx.fill();
  ctx.rotate(spin);ctx.strokeStyle='#334155';ctx.lineWidth=16;for(let k=0;k<3;k++){const a=k*Math.PI*2/3;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(a)*80,Math.sin(a)*80);ctx.stroke();}ctx.restore();}
function buildScenes(){A={};
  A.four0=aw('four',0);A.year0=aw('five',0);A.remember0=aw('remember',0);A.six0=aw('six',0,1);
  A.husband1=aw('husband',1);A.minute1=aw('minute',1);A.closed1=aw('closed',1);
  A.bath2=aw('bath',2);A.choc2=aw('chocolate',2);A.cash2=aw('cash',2);
  A.june3=aw('june',3);A.year3=aw('seven',3);A.london3=aw('london',3);
  A.plastic4=aw('plastic',4);A.cheque4=aw('cheque',4);A.rad4=aw('radioactive',4);
  A.today5=aw("today's",5);A.pin5=aw('pin',5);
  A.keypad6=aw('keypad',6);A.scr6=aw('scrambles',6);A.code6=aw('code',6);A.type6=aw('type',6);
  A.races7=aw('races',7);A.bank7=aw('bank',7);A.box7=aw('box',7);A.yes7=aw('yes',7);
  A.twist=aw('twist',8);A.never8=aw('never',8);A.fraud8=aw('fraud',8);
  A.india9=aw("india's",9);A.year9=aw('seven',9);A.mumbai9=aw('mumbai',9);
  A.digits10=aw('digits',10);A.six10=aw('six',10);A.cover10=aw('cover',10);
  buildFromLines([sHook,sLate,sBath,sFirst,sCheque,sHow,sScramble,sRace,sTwist,sIndia,sPayoff],[1,0,0,0,0,0,0,0,1,0,1]);}
function sHook(t,a,b){bgStudio('#E0F2FE','#BAE6FD');keypad(260,860,.95,Math.floor(t*3)%12);
  const f=Math.min(4,Math.floor(clamp(prog(t,A.four0-.3,1))*4.99));pinDots(260,560,4,f,C.navy,50);
  photoHost(t,{x:800,y:800,sc:.8,poses:[[0,'point'],[A.remember0,'shrug']],exprs:[[0,'excited'],[A.remember0,'smirk']]});
  inAt(t,A.year0-.1,p=>scaled(270,1180,p,()=>label(0,0,'1965',{size:60,col:C.navy,fg:'#fff'})));
  inAt(t,A.remember0-.2,p=>scaled(330,1210,p,()=>bubble(-280,-55,560,110,"I CAN'T REMEMBER SIX!",{size:38,col:'#fff',fg:C.red})));
  headline(t,'WHY ONLY 4 DIGITS?',.05,{y:280,size:96,col:C.navy});}
function sLate(t,a,b){bgStudio('#F1F5F9','#CBD5E1');bankBuilding(540,880,1.4);
  const m=30+clamp(prog(t,A.minute1-.6,.8));clockFace(820,560,95,12,m);
  inAt(t,A.closed1-.1,p=>scaled(540,1010,p,()=>{ctx.rotate(-.08);label(0,0,'CLOSED',{size:80,col:C.red,fg:'#fff'});}));
  inAt(t,A.minute1-.1,p=>scaled(820,710,p,()=>label(0,0,'12:31',{size:44,col:C.navy,fg:'#fff'})));
  inAt(t,A.husband1-.1,p=>scaled(320,520,p,()=>label(0,0,'HER HUSBAND, JOHN',{size:36,col:C.gold,fg:C.navy})));
  inAt(t,A.husband1+.2,p=>scaled(320,590,p,()=>label(0,0,'SHEPHERD-BARRON',{size:36,col:C.gold,fg:C.navy})));
  inAt(t,A.closed1,p=>scaled(540,1260,p,()=>label(0,0,'SATURDAY. NO CASH FOR THE WEEKEND',{size:34,col:C.navy,fg:'#fff'})));
  headline(t,'ONE MINUTE LATE',a+.05,{y:300,col:C.red,fg:'#fff',size:110});}
function sBath(t,a,b){bgStudio('#ECFEFF','#A5F3FC');ctx.fillStyle='#fff';rr(140,1000,560,230,110);ctx.fill();ctx.strokeStyle='#94A3B8';ctx.lineWidth=8;ctx.stroke();
  for(let i=0;i<9;i++){const bx=190+i*58,by=1000-((t*40+i*37)%90);ctx.fillStyle='rgba(255,255,255,.9)';ctx.beginPath();ctx.arc(bx,by,26+8*Math.sin(i+t*2),0,7);ctx.fill();ctx.strokeStyle='#BAE6FD';ctx.lineWidth=3;ctx.stroke();}
  inAt(t,A.bath2-.1,p=>scaled(420,940,p,()=>label(0,0,'THE BATH, 1965',{size:40,col:C.navy,fg:'#fff'})));
  inAt(t,A.choc2-.2,p=>scaled(700,640,p,()=>{ctx.fillStyle='#fff';ctx.beginPath();ctx.ellipse(0,0,300,190,0,0,7);ctx.fill();[[-200,240,30],[-260,320,18]].forEach(([cx,cy,r])=>{ctx.beginPath();ctx.arc(cx,cy,r,0,7);ctx.fill();});
    ctx.fillStyle='#7C2D12';rr(-230,-110,150,220,16);ctx.fill();ctx.fillStyle='#FDE68A';rr(-210,-90,110,80,8);ctx.fill();ctx.fillStyle='#A16207';rr(-200,20,90,50,6);ctx.fill();
    bigText(0,15,'→',80,C.navy,{stroke:'#fff'});ctx.fillStyle='#16A34A';for(let k=0;k<3;k++){rr(90+k*12,-60+k*30,150,70,8);ctx.fill();}ctx.fillStyle='#fff';ctx.font='36px Anton';ctx.textAlign='center';ctx.fillText('£',190,40);}));
  inAt(t,A.cash2-.1,p=>scaled(700,880,p,()=>label(0,0,'SWEETS OUT? CASH OUT!',{size:40,col:C.gold,fg:C.navy})));
  headline(t,'THE BATH IDEA',a+.05,{y:300,col:C.blue,fg:'#fff',size:116});}
function sFirst(t,a,b){bgStudio('#FEF3C7','#FDE68A');bankBuilding(540,1000,1.2,'#FFFBEB');atmBox(540,1050,.5,'CASH');
  inAt(t,A.june3-.1,p=>scaled(540,520,p,()=>label(0,0,'27 JUNE',{size:64,col:C.navy,fg:'#fff'})));
  inAt(t,A.year3-.2,p=>scaled(540,650,p,()=>bigText(0,0,'1967',120,C.red,{stroke:'#fff'})));
  inAt(t,A.london3-.1,p=>scaled(540,1260,p,()=>label(0,0,'ENFIELD, LONDON',{size:50,col:C.blue,fg:'#fff'})));
  inAt(t,A.london3+.3,p=>scaled(540,1360,p,()=>label(0,0,'£10 PER GO',{size:40,col:C.gold,fg:C.navy})));
  headline(t,'WORLD FIRST',a+.05,{y:300,col:C.navy,fg:'#fff',size:120});}
function sCheque(t,a,b){bgDark();inAt(t,A.plastic4-.1,p=>{scaled(300,640,p,()=>{ctx.fillStyle='#3B82F6';rr(-150,-95,300,190,20);ctx.fill();ctx.fillStyle=C.gold;rr(-110,-40,60,46,8);ctx.fill();});cross(420,560,40,p);});
  inAt(t,A.plastic4,p=>scaled(300,800,p,()=>label(0,0,'NO CARDS YET',{size:38,col:'#fff',fg:C.navy})));
  inAt(t,A.cheque4-.2,p=>scaled(560,1040,p,()=>{ctx.rotate(-.05);ctx.fillStyle='#FEF9C3';rr(-380,-150,760,300,16);ctx.fill();ctx.strokeStyle='#A16207';ctx.lineWidth=4;for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(-340,-70+i*60);ctx.lineTo(120,-70+i*60);ctx.stroke();}
    ctx.fillStyle='#A16207';ctx.font='40px Anton';ctx.textAlign='left';ctx.fillText('CASH VOUCHER',-340,-100);}));
  inAt(t,A.rad4-.2,p=>{const g=.5+.5*Math.sin(t*6);ctx.save();ctx.shadowColor='#FACC15';ctx.shadowBlur=40*g;radSym(820,1060,80*p,t);ctx.restore();});
  inAt(t,A.rad4,p=>scaled(560,1300,p,()=>label(0,0,'CARBON-14, A TINY TRACE',{size:44,col:'#FACC15',fg:C.navy})));
  note(540,470,'Inventor: you would need to eat 136,000 to be harmed',{size:26,col:'rgba(255,255,255,.75)'});
  headline(t,'RADIOACTIVE CHEQUES',a+.05,{y:300,col:'#FACC15',fg:C.navy,size:92});}
function sHow(t,a,b){bgStudio('#E0E7FF','#C7D2FE');atmBox(540,900,1.15,'ENTER PIN');
  inAt(t,A.pin5-.2,p=>scaled(860,560,p,()=>bigText(0,0,'?',200,C.red,{stroke:'#fff'})));
  headline(t,'HOW TODAY?',a+.05,{y:300,col:C.blue,fg:'#fff',size:120});}
function sScramble(t,a,b){bgDark();keypad(290,900,1,[3,6,0,8][Math.floor(t*4)%4]);const pin='4719';const p=clamp(prog(t,A.scr6-.1,1.2));
  ctx.save();ctx.font='80px Anton';ctx.textAlign='center';for(let i=0;i<4;i++){const ch=p<(i+1)/4?pin[i]:'0123456789ABCDEF'[Math.floor(rand(i*13+Math.floor(t*12))*16)];ctx.fillStyle=p<(i+1)/4?'#fff':K.cyan;ctx.fillText(ch,640+i*90,720);}ctx.restore();
  inAt(t,A.code6-.1,p=>{padlock(820,1000,120*p,{col:C.gold,glow:.6});scaled(780,1230,p,()=>label(0,0,'SECRET CODE',{size:44,col:K.cyan,fg:C.navy}));});
  inAt(t,A.keypad6-.1,p=>scaled(290,560,p,()=>label(0,0,'SMART KEYPAD',{size:40,col:C.gold,fg:C.navy})));
  inAt(t,A.type6-.1,p=>scaled(540,1360,p,()=>label(0,0,'SCRAMBLED INSTANTLY',{size:40,col:'#fff',fg:C.navy})));
  headline(t,'LOCKED AT THE KEYS',a+.05,{y:300,col:K.cyan,fg:C.navy,size:100});}
function sRace(t,a,b){bgStudio('#F0FDF4','#BBF7D0');atmBox(200,900,.6,'');bankBuilding(830,780,.8);vault(830,1050,.6,t,t*2*(t>A.box7?1:0));
  ctx.strokeStyle='rgba(15,27,45,.35)';ctx.lineWidth=8;ctx.setLineDash([24,18]);ctx.beginPath();ctx.moveTo(300,880);ctx.lineTo(660,880);ctx.stroke();ctx.setLineDash([]);
  const p=clamp(prog(t,A.races7-.1,1.1));if(p>0&&p<1)padlock(lerp(310,650,p),880,60,{col:C.gold});
  inAt(t,A.bank7-.1,p=>scaled(830,560,p,()=>label(0,0,'YOUR BANK',{size:44,col:C.navy,fg:'#fff'})));
  inAt(t,A.box7-.1,p=>scaled(830,1240,p,()=>label(0,0,'SECURITY BOX',{size:40,col:C.gold,fg:C.navy})));
  inAt(t,A.yes7-.1,p=>{tick(470,1130,55,p);scaled(470,1230,p,()=>label(0,0,'YES',{size:40,col:K.green,fg:'#fff'}));});
  inAt(t,A.yes7+.4,p=>{cross(470,1380,40,p);});
  headline(t,'RACE TO THE BANK',a+.05,{y:300,col:K.green,fg:C.navy,size:104});}
function sTwist(t,a,b){studio(t,{zoom:1.05,dim:.15});photoHost(t,{x:810,y:780,sc:1.0,enter:a,poses:[[a,'point'],[A.fraud8-.3,'fist']],exprs:[[a,'suspicious'],[A.fraud8,'serious']]});
  inAt(t,A.never8-.1,p=>scaled(290,760,p,()=>{label(0,0,'ATM COMPUTER',{size:44,col:'#fff',fg:C.navy});}));
  inAt(t,A.never8+.1,p=>scaled(290,880,p,()=>{label(0,0,'SEES: ••••',{size:50,col:K.cyan,fg:C.navy});}));
  inAt(t,A.fraud8-.2,p=>scaled(300,1100,p,()=>{label(0,0,'ASKS YOUR PIN?',{size:44,col:'#fff',fg:C.navy});}));
  inAt(t,A.fraud8-.05,p=>scaled(300,1210,p,()=>{label(0,0,'= FRAUD',{size:60,col:C.red,fg:'#fff'});}));
  headline(t,'THE TWIST',a+.05,{y:280,col:C.red,fg:'#fff',size:110});}
function sIndia(t,a,b){bgStudio('#FFEDD5','#FDBA74');ctx.fillStyle='rgba(15,27,45,.8)';
  [[80,120,260],[200,90,330],[290,140,220],[430,100,380],[530,130,280],[660,90,350],[750,150,240],[900,110,300]].forEach(([x,w,h])=>{ctx.fillRect(x,1180-h,w,h);});ctx.fillRect(0,1180,W,40);
  inAt(t,A.india9-.1,p=>scaled(540,560,p,()=>label(0,0,"INDIA'S FIRST ATM",{size:60,col:C.navy,fg:'#fff'})));
  inAt(t,A.year9-.3,p=>scaled(540,760,p,()=>bigText(0,0,'1987',150,C.orange,{stroke:'#fff'})));
  inAt(t,A.mumbai9-.1,p=>scaled(540,1290,p,()=>label(0,0,'MUMBAI',{size:64,col:C.red,fg:'#fff'})));
  note(540,440,'Set up by HSBC (bank history pages)',{size:26});
  headline(t,'AND INDIA?',a+.05,{y:300,col:C.orange,fg:'#fff',size:120});}
function sPayoff(t,a,b){bgStudio('#E0F2FE','#BAE6FD');keypad(280,830,.95,-1,clamp(prog(t,A.cover10-.1,.6)));
  photoHost(t,{x:800,y:800,sc:1.0,enter:a,poses:[[a,'explain'],[A.cover10-.3,'point']],exprs:[[a,'happy'],[A.cover10,'smirk']]});
  inAt(t,A.digits10-.1,p=>{scaled(280,540,p,()=>pinDots(0,0,4,4,C.navy,46));});
  inAt(t,A.six10-.1,p=>scaled(280,1100,p,()=>label(0,0,'SIX WAS TOO MANY',{size:38,col:C.navy,fg:'#fff'})));
  inAt(t,A.cover10-.1,p=>scaled(300,1190,p,()=>label(0,0,'COVER THE KEYPAD',{size:44,col:C.red,fg:'#fff'})));
  headline(t,'4 DIGITS, 1 WIFE',a+.05,{y:280,col:C.blue,fg:'#fff',size:110});}
