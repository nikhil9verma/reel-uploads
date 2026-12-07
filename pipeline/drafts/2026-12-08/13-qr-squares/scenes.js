// ---------- reel 13: why your QR code has 3 big squares ----------
const Q={g:'#22C55E',b:'#2F6BFF',y:'#FFC83D'};
// deterministic QR-like grid (21x21) with 3 finder squares; dmg = fraction of modules hidden by a tear
function qr(x,y,s,{hl=0,dmg=0,rot=0,glowFinder=0,ink='#0F1B2D',bg='#fff',bits=0}={}){const n=21,m=s/n;ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.translate(-s/2,-s/2);
  ctx.fillStyle=bg;ctx.shadowColor='rgba(0,0,0,.25)';ctx.shadowBlur=30;rr(-m*1.5,-m*1.5,s+m*3,s+m*3,m);ctx.fill();ctx.shadowBlur=0;
  const fin=(i,j)=>(i<7&&j<7)||(i>=n-7&&j<7)||(i<7&&j>=n-7);
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){if(fin(i,j))continue;if(rand(i*31+j*7+3)<.5)continue;
    if(dmg>0&&(i+j)>n*(2-Math.sqrt(2*dmg))+Math.sin(i*1.7+j)*1.2)continue;ctx.fillStyle=bits?(rand(i*5+j)>.5?Q.b:ink):ink;ctx.fillRect(i*m,j*m,m*.96,m*.96);}
  [[0,0],[n-7,0],[0,n-7]].forEach(([i,j],k)=>{ctx.save();if(glowFinder){ctx.shadowColor=Q.y;ctx.shadowBlur=50*glowFinder;}
    ctx.fillStyle=hl?Q.y:ink;ctx.fillRect(i*m,j*m,7*m,7*m);ctx.fillStyle=bg;ctx.fillRect((i+1)*m,(j+1)*m,5*m,5*m);ctx.fillStyle=hl?Q.y:ink;ctx.fillRect((i+2)*m,(j+2)*m,3*m,3*m);ctx.restore();});
  if(dmg>0){const k=n*(2-Math.sqrt(2*dmg))*m;ctx.save();ctx.fillStyle='rgba(0,0,0,.08)';ctx.beginPath();ctx.moveTo(k-s-m*1.5+m*1.5,s+m*1.5);for(let q=0;q<=12;q++){const u=q/12;ctx.lineTo(lerp(k-s,s+m*1.5,u)+Math.sin(q*2.3)*m*.8,lerp(s+m*1.5,k-s,u)+Math.cos(q*1.9)*m*.8);}ctx.lineTo(s+m*1.5,s+m*1.5);ctx.closePath();ctx.fillStyle='#A07850';ctx.shadowColor='rgba(0,0,0,.35)';ctx.shadowBlur=18;ctx.fill();ctx.restore();}
  ctx.restore();}
function scanBox(x,y,s,p,col=Q.g){ctx.save();ctx.strokeStyle=col;ctx.lineWidth=10;ctx.lineCap='round';const h=s/2,l=s*.22*p;
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>{ctx.beginPath();ctx.moveTo(x+a*h,y+b*h-b*(-l));ctx.lineTo(x+a*h,y+b*h);ctx.lineTo(x+a*h-a*l,y+b*h);ctx.stroke();});ctx.restore();}
function car(x,y,s,col='#E11D48'){ctx.save();ctx.translate(x,y);ctx.fillStyle=col;rr(-s*.6,-s*.25,s*1.2,s*.3,s*.08);ctx.fill();rr(-s*.32,-s*.48,s*.6,s*.28,s*.1);ctx.fill();
  ctx.fillStyle='#BFDBFE';rr(-s*.25,-s*.43,s*.22,s*.18,s*.04);ctx.fill();rr(s*.02,-s*.43,s*.2,s*.18,s*.04);ctx.fill();ctx.fillStyle='#111';[-.35,.35].forEach(k=>{ctx.beginPath();ctx.arc(k*s,s*.06,s*.13,0,7);ctx.fill();});ctx.restore();}
function buildScenes(){A={};
  A.three=at('three');A.squares=at('squares');A.decor=at('decoration.');A.camera=at('camera');A.where=at('where');A.big=at('big',0,wi('where'));A.up=at('up.');
  A.upside=at('upside');A.side=at('sideways,');A.angle=at('angle.');A.ones=at('ones');A.upi=at('UPI');A.amount=at('amount.');
  A.japan=at('Japan');A.car=at('car');A.twist=at('twist.');A.backup=at('backup');A.third=at('third');A.torn=at('torn');A.chai=at('chaiwala');
  A.find=at('find');A.survive=at('survive.');A.never=at('never');
  buildFromLines([sHook,sNotDeco,sFinder,sRotate,sBits,sJapan,sTwist,sDamage,sChai,sPayoff],[1,0,0,0,0,0,1,0,0,1]);}
function sHook(t,a,b){studio(t,{zoom:lerp(1.12,1.03,eIO(prog(t,a,b-a)))});photoHost(t,{x:780,y:760,sc:1.02,poses:[[0,'point']],exprs:[[0,'suspicious'],[A.three,'surprised']]});
  inAt(t,.1,p=>scaled(300,900,p,()=>{qr(0,0,380,{hl:t>A.three?1:0,glowFinder:t>A.three?.6+.4*Math.sin(t*6):0});}));
  headline(t,t<A.three-.2?'YOU SCAN THIS DAILY':'WHY 3 SQUARES?',t<A.three-.2?.05:A.three-.2,{y:260,size:96,col:t<A.three-.2?C.navy:C.red});dust(t);}
function sNotDeco(t,a,b){bgStudio('#E0F2FE','#93C5FD');phone(540,950,700,{screen:'#0B1220'});
  ctx.save();ctx.beginPath();rr(540-170,950-330,340,660,30);ctx.clip();qr(540,930,260,{hl:1});scanBox(540,930,300+20*Math.sin(t*5),clamp(prog(t,A.camera-.3,.5)));
  const sy=lerp(780,1080,(Math.sin(t*3)+1)/2);ctx.fillStyle='rgba(34,197,94,.5)';ctx.fillRect(380,sy,320,6);ctx.restore();
  inAt(t,A.decor-.2,p=>{cross(250,560,50,p);label(250,660,'DECORATION',{size:40,col:C.red,a:clamp(p)});});
  inAt(t,A.camera,p=>{tick(830,560,50,p);label(830,660,'FINDER',{size:40,col:Q.g,a:clamp(p)});});
  headline(t,'NOT DECORATION',a+.05,{y:300,col:'#1D4ED8',size:104});}
function sFinder(t,a,b){bgDark();const s=520;qr(540,950,s,{hl:1,glowFinder:.6});
  const pts=[[540-s/2+s*7/42,950-s/2+s*7/42],[540+s/2-s*7/42,950-s/2+s*7/42],[540-s/2+s*7/42,950+s/2-s*7/42]];
  if(t>A.where-.3){ctx.save();ctx.strokeStyle=Q.y;ctx.lineWidth=8;ctx.setLineDash([22,14]);ctx.beginPath();ctx.moveTo(...pts[1]);ctx.lineTo(...pts[0]);ctx.lineTo(...pts[2]);ctx.stroke();ctx.restore();}
  inAt(t,A.where-.2,p=>label(540,560,'① WHERE IT IS',{size:46,col:Q.g,a:clamp(p)}));
  inAt(t,A.big-.2,p=>label(540,1300,'② HOW BIG',{size:46,col:Q.b,a:clamp(p)}));
  inAt(t,A.up-.4,p=>{label(540,1400,'③ WHICH WAY IS UP',{size:46,col:C.orange,a:clamp(p)});});
  headline(t,'THE 3 FINDERS',a+.05,{y:300,col:Q.y,fg:C.navy,size:104});}
function sRotate(t,a,b){bgStudio('#FEF3C7','#FCD34D');const r=t<A.side?lerp(0,Math.PI,eIO(prog(t,A.upside-.3,.8))):t<A.angle?lerp(Math.PI,Math.PI*1.5,eIO(prog(t,A.side-.2,.6))):lerp(Math.PI*1.5,Math.PI*2.15,eIO(prog(t,A.angle-.3,.6)));
  ctx.save();ctx.translate(540,950);if(t>A.angle-.3){ctx.transform(1,0,-.35,.8,0,0);}qr(0,0,440,{rot:r,hl:1});ctx.restore();
  [[A.upside,'UPSIDE DOWN'],[A.side,'SIDEWAYS'],[A.angle,'AT AN ANGLE']].forEach(([w,s],i)=>inAt(t,w-.2,p=>{tick(220,1330+i*0,36,p);},.3));
  const cur=t<A.side?'UPSIDE DOWN':t<A.angle?'SIDEWAYS':'AT AN ANGLE';inAt(t,A.upside-.3,p=>label(560,1330,cur+' ✓',{size:52,col:Q.g,a:clamp(p)}));
  headline(t,'STILL SCANS',a+.05,{y:300,col:'#B45309',size:110});}
function sBits(t,a,b){bgDark();const s=440;qr(540,880,s,{bits:1});
  const n=Math.floor(eOut(prog(t,A.ones-.2,1.2))*48);ctx.save();ctx.font='40px Anton';ctx.textAlign='center';for(let i=0;i<n;i++){ctx.fillStyle=i%2?'#38BDF8':'#FFC83D';ctx.globalAlpha=.85;ctx.fillText(rand(i+9)>.5?'1':'0',120+(i%12)*76,520+Math.floor(i/12)*0+(i<12?0:-9999));}ctx.restore();
  const items=[[A.upi,'UPI ID: shop@bank'],[A.upi+.5,'NAME: Sharma Store'],[A.amount-.2,'AMOUNT: ₹50']];
  items.forEach(([w,s],i)=>inAt(t,w-.2,p=>scaled(540,1220+i*90,p,()=>label(0,0,s,{size:42,col:i==2?Q.g:Q.b}))));
  headline(t,'1s AND 0s',a+.05,{y:300,col:'#0369A1',size:116});}
function sJapan(t,a,b){bgStudio('#FFE4E6','#FDA4AF');ctx.save();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(540,700,150,0,7);ctx.fill();ctx.fillStyle='#E11D48';ctx.beginPath();ctx.arc(540,700,60,0,7);ctx.fill();ctx.restore();
  inAt(t,A.japan-.2,p=>label(540,900,'JAPAN · 1994',{size:64,col:C.navy,a:clamp(p)}));
  const cx=lerp(-200,1280,((t-A.car+.6)/(b-A.car+.6)));if(t>A.car-.6){car(cx,1230,260);qr(cx-10,1180,70,{});}
  ctx.fillStyle='rgba(15,27,45,.25)';ctx.fillRect(0,1300,W,16);
  note(540,1420,'Made by Denso Wave to track car parts',{size:28});headline(t,'WHERE IT CAME FROM',a+.05,{y:300,size:92});}
function sTwist(t,a,b){studio(t,{zoom:1.05,dim:.1});photoHost(t,{x:770,y:770,sc:1.02,enter:a,poses:[[a,'point'],[A.backup-.3,'explain']],exprs:[[a,'suspicious'],[A.backup,'excited']]});
  inAt(t,A.backup-.4,p=>scaled(290,900,p,()=>{qr(-40,-40,240,{});qr(40,40,240,{bits:1});label(0,230,'BACKUP COPIES',{size:44,col:Q.g});}));
  headline(t,'THE TWIST',a+.05,{y:290,col:C.red,size:110});}
function sDamage(t,a,b){bgStudio('#E5E7EB','#9CA3AF');const d=clamp(prog(t,A.third-.8,1.2))*.32;qr(540,900,500,{dmg:d});
  if(t>A.torn-.2){scanBox(540,900,580,1);inAt(t,A.torn,p=>tick(820,640,60,p));}
  counter(540,1330,0,30,t,A.third-.6,1,v=>'UP TO '+Math.round(v)+'% DAMAGED',80,C.red,{stroke:'#fff'});
  note(540,1420,'Highest error-correction level (H). Lower levels survive less.',{size:26});headline(t,'STILL SCANS',a+.05,{y:300,col:'#15803D',size:110});}
function sChai(t,a,b){bgStudio('#FFEDD5','#FDBA74');ctx.save();ctx.fillStyle='#92400E';rr(170,1020,740,330,30);ctx.fill();ctx.fillStyle='#B45309';rr(140,980,800,70,20);ctx.fill();ctx.restore();
  ctx.save();ctx.translate(380,860);ctx.fillStyle='#fff';rr(-40,-60,140,170,20);ctx.fill();ctx.fillStyle='#C2410C';rr(-30,-20,120,120,14);ctx.fill();ctx.restore();
  ctx.save();ctx.globalAlpha=.85;qr(700,790,270,{dmg:.18});ctx.restore();for(let i=0;i<3;i++){ctx.save();ctx.globalAlpha=.35*(1-((t*0.6+i/3)%1));ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(420+Math.sin(t*2+i)*20,760-((t*60+i*60)%180),18,0,7);ctx.fill();ctx.restore();}
  inAt(t,A.chai,p=>tick(870,640,50,p));headline(t,'STILL WORKS',a+.05,{y:300,col:'#C2410C',size:110});}
function sPayoff(t,a,b){studio(t,{zoom:lerp(1.03,1.1,eIO(prog(t,a,b-a)))});photoHost(t,{x:760,y:760,sc:1.05,enter:a,poses:[[a,'explain'],[A.never-.6,'explainWide']],exprs:[[a,'happy'],[A.never-.6,'excited']]});
  inAt(t,a+.1,p=>scaled(300,880,p,()=>qr(0,0,320,{hl:1,glowFinder:.5+.5*Math.sin(t*5)})));
  if(t<A.survive-.3)headline(t,'3 SQUARES TO FIND IT',A.find-.4,{y:270,size:88,col:Q.y,fg:C.navy});else headline(t,'BACKUP DOTS\nTO SURVIVE',A.survive-.3,{y:250,size:92,col:Q.g,fg:'#fff'});dust(t,'rgba(255,220,140,.7)',40);}
