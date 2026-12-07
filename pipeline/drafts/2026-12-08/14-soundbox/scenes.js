// ---------- reel 14: how the payment speaker knows you paid ----------
const P={g:'#22C55E',b:'#2F6BFF',box:'#1E3A8A'};
function sbox(x,y,s,t,{talk=0,amt='₹50',sim=0,glow=0}={}){ctx.save();ctx.translate(x,y);if(glow){ctx.shadowColor=P.g;ctx.shadowBlur=60*glow;}
  ctx.fillStyle=P.box;rr(-s*.45,-s*.6,s*.9,s*1.2,s*.16);ctx.fill();ctx.shadowBlur=0;ctx.fillStyle='#0B1220';rr(-s*.32,-s*.45,s*.64,s*.22,s*.05);ctx.fill();
  ctx.fillStyle=P.g;ctx.font=`${s*.16}px Anton`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(amt,0,-s*.34);
  ctx.fillStyle='#93C5FD';for(let i=0;i<5;i++)for(let j=0;j<4;j++){ctx.beginPath();ctx.arc(-s*.24+i*s*.12,s*.02+j*s*.12,s*.03,0,7);ctx.fill();}
  ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(0,s*.48,s*.04,0,7);ctx.fill();
  if(talk>0){ctx.strokeStyle=`rgba(255,200,61,${talk})`;ctx.lineWidth=s*.035;ctx.lineCap='round';for(let k=0;k<3;k++){const r=s*(.55+k*.18)+((t*200)%(s*.18));ctx.beginPath();ctx.arc(s*.1,s*.1,r,-.6,.6);ctx.stroke();}}
  if(sim>0){ctx.save();ctx.globalAlpha=sim;ctx.fillStyle=C.gold;ctx.beginPath();ctx.moveTo(-s*.2,-s*.15);ctx.lineTo(s*.12,-s*.15);ctx.lineTo(s*.2,-s*.07);ctx.lineTo(s*.2,s*.3);ctx.lineTo(-s*.2,s*.3);ctx.closePath();ctx.fill();
    ctx.fillStyle='#B8860B';rr(-s*.1,-s*.02,s*.2,s*.2,s*.03);ctx.fill();ctx.restore();}
  ctx.restore();}
function bank(x,y,s,col,txt){ctx.save();ctx.translate(x,y);ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(-s*.6,-s*.5);ctx.lineTo(0,-s*.85);ctx.lineTo(s*.6,-s*.5);ctx.closePath();ctx.fill();
  ctx.fillRect(-s*.55,-s*.5,s*1.1,s*.1);for(let i=0;i<4;i++)ctx.fillRect(-s*.45+i*s*.28,-s*.38,s*.12,s*.6);ctx.fillRect(-s*.6,s*.22,s*1.2,s*.12);ctx.restore();label(x,y+s*.6,txt,{size:36,col});}
function server(x,y,s,t){ctx.save();ctx.translate(x,y);for(let k=0;k<3;k++){ctx.fillStyle='#1F2937';rr(-s*.5,-s*.6+k*s*.42,s,s*.36,s*.05);ctx.fill();for(let l=0;l<4;l++){ctx.fillStyle=(Math.sin(t*8+k*3+l)>0)?P.g:'#374151';ctx.beginPath();ctx.arc(-s*.35+l*s*.1,-s*.42+k*s*.42,s*.03,0,7);ctx.fill();}}ctx.restore();}
function packet(x0,y0,x1,y1,p,col=C.gold){if(p<=0||p>=1)return;const x=lerp(x0,x1,p),y=lerp(y0,y1,p)-Math.sin(p*Math.PI)*80;ctx.save();ctx.shadowColor=col;ctx.shadowBlur=30;ctx.fillStyle=col;rr(x-34,y-22,68,44,10);ctx.fill();ctx.restore();}
function buildScenes(){A={};
  A.fifty=at('fifty');A.loud=at('loud.');A.how=at('How');A.phone=at("phone.");A.shop=at("shopkeeper's");A.sim=at('SIM');A.online=at('online');
  A.pay=at('pay,');A.upi=at('UPI');A.shopbank=at("shop's",0,wi('UPI'));A.lands=at('lands,');A.server=at('server');A.box=at('box',0,wi('server'));
  A.hindi=at('Hindi,');A.tamil=at('Tamil,');A.bengali=at('Bengali');A.more=at('more');A.twist=at('twist.');A.proof=at('proof.');
  A.screenshot=at('screenshot');A.faked=at('faked.');A.busy=at('busy');A.speaks=at('speaks');A.arrived=at('arrived.');A.novoice=at('voice.');
  A.serv2=at('server,',0);A.simw=at('SIM',0,wi('server,'));A.speaker=at('speaker,');A.seconds=at('seconds.');
  buildFromLines([sHook,sNotPhone,sSim,sUpi,sSignal,sLang,sTwist,sFake,sProof,sPayoff],[1,0,0,0,0,0,1,0,0,1]);}
function sHook(t,a,b){studio(t,{zoom:lerp(1.12,1.03,eIO(prog(t,a,b-a)))});photoHost(t,{x:780,y:760,sc:1.02,poses:[[0,'point'],[A.how-.2,'shrug']],exprs:[[0,'excited'],[A.how-.2,'suspicious']]});
  inAt(t,.1,p=>scaled(290,930,p,()=>sbox(0,0,330,t,{talk:t>A.loud-.5?1:0,amt:'₹50',glow:t>A.loud-.5?.6:0})));
  headline(t,t<A.how-.3?'"₹50 RECEIVED!"':'HOW DOES IT KNOW?',t<A.how-.3?.05:A.how-.3,{y:260,size:96,col:t<A.how-.3?P.g:C.red,fg:t<A.how-.3?'#fff':C.cream});dust(t);}
function sNotPhone(t,a,b){bgStudio('#E0E7FF','#A5B4FC');sbox(540,1000,320,t,{});
  inAt(t,a+.2,p=>{phone(220,800,300,{});ctx.save();ctx.strokeStyle=C.red;ctx.lineWidth=8;ctx.setLineDash([18,14]);ctx.beginPath();ctx.moveTo(300,820);ctx.lineTo(400,950);ctx.stroke();ctx.restore();cross(350,880,40,p);});
  inAt(t,A.shop-.3,p=>{phone(860,800,300,{});ctx.save();ctx.strokeStyle=C.red;ctx.lineWidth=8;ctx.setLineDash([18,14]);ctx.beginPath();ctx.moveTo(780,820);ctx.lineTo(680,950);ctx.stroke();ctx.restore();cross(730,880,40,p);});
  label(220,1010,'YOUR PHONE',{size:34,col:C.navy});inAt(t,A.shop-.3,p=>label(860,1010,"SHOP'S PHONE",{size:34,col:C.navy,a:clamp(p)}));
  headline(t,'NOT CONNECTED',a+.05,{y:300,col:'#4338CA',size:104});}
function sSim(t,a,b){bgDark();const o=eIO(prog(t,A.sim-.6,.9));sbox(540,1000,420,t,{sim:0});
  ctx.save();ctx.translate(540,1000);ctx.scale(1,1);ctx.globalAlpha=o;ctx.fillStyle='rgba(15,23,42,.85)';rr(-190,-250,380,500,60);ctx.fill();ctx.restore();
  if(o>0)sbox(540,1000,420,t,{sim:o});
  inAt(t,A.online-.3,p=>{tower(870,760,180,'#38BDF8');waves(870,560,30,t);label(540,1380,'ONLINE ALL DAY',{size:56,col:P.g,a:clamp(p)});});
  headline(t,'A SIM INSIDE',a+.05,{y:300,col:C.gold,fg:C.navy,size:110});}
function sUpi(t,a,b){bgStudio('#DCFCE7','#86EFAC');phone(170,900,260,{});bank(420,980,200,P.b,'YOUR BANK');bank(800,980,200,'#15803D',"SHOP'S BANK");
  packet(220,860,400,800,prog(t,A.pay-.1,.6),P.g);packet(440,800,780,800,prog(t,A.upi,.9),P.g);
  inAt(t,A.upi-.2,p=>label(610,640,'UPI',{size:80,col:'#6D28D9',a:clamp(p)}));headline(t,'YOU HIT PAY',a+.05,{y:300,col:'#15803D',size:110});}
function sSignal(t,a,b){bgDark();bank(200,1000,180,'#22C55E',"SHOP'S BANK");server(540,700,220,t);tower(560,1300,200,'#38BDF8');sbox(880,1180,220,t,{talk:t>A.box?1:0,glow:t>A.box?.5:0});
  label(540,520,'PAYMENT COMPANY',{size:36,col:'#93C5FD'});packet(260,920,480,720,prog(t,A.lands-.3,.6));packet(600,720,620,1140,prog(t,A.server,.6));packet(640,1140,840,1100,prog(t,A.box-.3,.5));
  headline(t,'A TINY MESSAGE',a+.05,{y:300,col:C.gold,fg:C.navy,size:104});}
function sLang(t,a,b){bgStudio('#FEF3C7','#FCD34D');sbox(540,1080,300,t,{talk:1});
  [[A.hindi,'HINDI',260,620],[A.tamil,'TAMIL',820,620],[A.bengali,'BENGALI',230,820],[A.more,'+ MANY MORE',830,820]].forEach(([w,s,x,y])=>inAt(t,w-.2,p=>scaled(x,y,p,()=>bubble(0,0,s.length*30+80,110,s,{size:48,col:'#fff',tail:x<540?-1:1}))));
  note(540,1400,'Paytm says its Soundbox speaks 11 languages',{size:26});headline(t,'YOUR LANGUAGE',a+.05,{y:300,col:'#B45309',size:110});}
function sTwist(t,a,b){studio(t,{zoom:1.05,dim:.1});photoHost(t,{x:770,y:770,sc:1.02,enter:a,poses:[[a,'point'],[A.proof-.3,'fist']],exprs:[[a,'suspicious'],[A.proof-.2,'serious']]});
  inAt(t,A.proof-.3,p=>scaled(300,900,p,()=>{sbox(0,0,260,t,{glow:.8});label(0,230,'PROOF',{size:70,col:P.g});}));
  headline(t,'THE TWIST',a+.05,{y:290,col:C.red,size:110});}
function sFake(t,a,b){bgStudio('#FFE4E6','#FDA4AF');ctx.save();ctx.fillStyle='#111827';ctx.shadowColor='rgba(0,0,0,.3)';ctx.shadowBlur=30;rr(200,640,320,620,44);ctx.fill();ctx.shadowBlur=0;ctx.fillStyle='#F8FAFC';rr(218,670,284,560,30);ctx.fill();ctx.restore();
  ctx.save();ctx.translate(360,880);tick(0,-40,70,1);ctx.font='56px Anton';ctx.fillStyle=C.navy;ctx.textAlign='center';ctx.fillText('PAID',0,90);ctx.fillStyle='#15803D';ctx.fillText('₹500',0,160);ctx.restore();
  inAt(t,A.faked-.3,p=>{ctx.save();ctx.translate(360,1130);ctx.rotate(-.2);ctx.scale(p,p);ctx.strokeStyle=C.red;ctx.lineWidth=12;rr(-170,-60,340,120,18);ctx.stroke();ctx.font='80px Anton';ctx.fillStyle=C.red;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('FAKE',0,6);ctx.restore();});
  inAt(t,A.busy-.2,p=>scaled(800,1000,p,()=>{figure(0,180,260,'#F59E0B');bubble(0,-160,260,100,'??',{size:56});}));
  headline(t,'SCREENSHOTS LIE',a+.05,{y:300,col:C.red,size:104});}
function sProof(t,a,b){bgDark();const ok=t>A.speaks-.2;sbox(540,980,380,t,{talk:ok&&t<A.arrived+1.2?1:0,glow:ok&&t<A.arrived+1.2?.7:0,amt:t>A.novoice-.4?'---':'₹50'});
  inAt(t,A.arrived-.3,p=>label(540,1330,'MONEY ARRIVED = IT SPEAKS',{size:46,col:P.g,a:clamp(p)}));
  inAt(t,A.novoice-.5,p=>{cross(800,700,50,p);label(540,1420,'NO MONEY, NO VOICE',{size:46,col:C.red,a:clamp(p)});});
  headline(t,'ONLY REAL MONEY TALKS',a+.05,{y:300,col:'#15803D',fg:'#fff',size:88});}
function sPayoff(t,a,b){studio(t,{zoom:lerp(1.03,1.1,eIO(prog(t,a,b-a)))});photoHost(t,{x:770,y:760,sc:1.05,enter:a,poses:[[a,'explain'],[A.serv2-.3,'explainWide']],exprs:[[a,'happy'],[A.serv2,'excited']]});
  inAt(t,A.serv2-.3,p=>scaled(290,640,p,()=>{server(0,0,150,t);}));inAt(t,A.simw-.2,p=>scaled(290,900,p,()=>{sbox(0,0,170,t,{sim:1});}));inAt(t,A.speaker-.2,p=>scaled(290,1160,p,()=>sbox(0,0,170,t,{talk:1})));
  headline(t,'SERVER · SIM · SPEAKER',A.serv2-.4,{y:270,size:84,col:C.gold,fg:C.navy});dust(t,'rgba(255,220,140,.7)',40);}
