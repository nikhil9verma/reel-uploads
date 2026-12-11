// ---------- reel 29: the weird code at the end of your OTP SMS ----------
const K={tag:'#A855F7',ok:'#22C55E',bad:'#F43F5E',sky:'#38BDF8',sms:'#E2E8F0'};
const TAG='Xk7pQ2+mR9d',CODE='482913';
const aw=(w,li,last=0)=>{let r=null;for(const x of WORDS)if(x[3]===li&&norm(x[0])===norm(w)){r=x[1];if(!last)return r;}if(r!==null)return r;console.error('anchor missing',w,li);return LS(li);};
function bigPhone(x,y,h,fn){ctx.save();ctx.translate(x,y);const w=h*.5;ctx.shadowColor='rgba(0,0,0,.35)';ctx.shadowBlur=40;ctx.fillStyle='#111827';rr(-w/2,-h/2,w,h,h*.07);ctx.fill();ctx.shadowBlur=0;
  ctx.fillStyle='#F8FAFC';rr(-w/2+h*.02,-h/2+h*.02,w-h*.04,h-h*.04,h*.055);ctx.fill();ctx.fillStyle='#111827';rr(-w*.12,-h/2+h*.035,w*.24,h*.02,h*.01);ctx.fill();
  ctx.save();rr(-w/2+h*.02,-h/2+h*.02,w-h*.04,h-h*.04,h*.055);ctx.clip();fn(w,h);ctx.restore();ctx.restore();}
function smsCard(x,y,w,t,{hl=0,size=34}={}){ctx.save();ctx.translate(x,y);const h=size*5.2;ctx.shadowColor='rgba(0,0,0,.18)';ctx.shadowBlur=20;ctx.fillStyle=K.sms;rr(-w/2,-h/2,w,h,size*.6);ctx.fill();ctx.shadowBlur=0;
  ctx.textAlign='left';ctx.textBaseline='middle';ctx.font=`600 ${size}px Mont`;ctx.fillStyle='#0F172A';ctx.fillText(`${CODE} is your login code.`,-w/2+size*.7,-h/2+size*1.2);
  ctx.font=`500 ${size*.85}px Mont`;ctx.fillStyle='#475569';ctx.fillText('Do not share it with anyone.',-w/2+size*.7,-h/2+size*2.4);
  ctx.font=`700 ${size*1.05}px Mont`;const tw=ctx.measureText(TAG).width;const tx=-w/2+size*.7,ty=-h/2+size*3.9;
  if(hl){ctx.save();ctx.globalAlpha=hl;ctx.fillStyle='rgba(168,85,247,.22)';rr(tx-12,ty-size*.75,tw+24,size*1.5,12);ctx.fill();ctx.strokeStyle=K.tag;ctx.lineWidth=6;ctx.beginPath();ctx.ellipse(tx+tw/2,ty,tw/2+40,size*1.05,0,0,6.29*hl);ctx.stroke();ctx.restore();}
  ctx.fillStyle=hl?K.tag:'#0F172A';ctx.fillText(TAG,tx,ty);ctx.restore();}
function appIcon(x,y,s,col,txt,{lock=0}={}){ctx.save();ctx.translate(x,y);ctx.fillStyle=col;rr(-s/2,-s/2,s,s,s*.24);ctx.fill();ctx.font=`${s*.42}px Anton`;ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(txt,0,2);
  if(lock)padlock(s*.38,s*.38,s*.42,{col:C.gold});ctx.restore();}
function otpBoxes(x,y,s,n,t,a,d){ctx.save();for(let i=0;i<6;i++){const bx=x+(i-2.5)*s*1.15;ctx.fillStyle='#fff';ctx.strokeStyle=i<n?K.ok:'#94A3B8';ctx.lineWidth=5;rr(bx-s/2,y-s*.6,s,s*1.2,s*.18);ctx.fill();ctx.stroke();
  const show=t>a+i*d;if(show){ctx.font=`${s*.7}px Anton`;ctx.fillStyle='#0F172A';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(CODE[i],bx,y+2);}}ctx.restore();}
function server(x,y,s){ctx.save();ctx.translate(x,y);for(let i=0;i<3;i++){ctx.fillStyle='#1E293B';rr(-s/2,-s*.6+i*s*.42,s,s*.36,s*.06);ctx.fill();ctx.fillStyle=i===1?K.ok:K.sky;ctx.beginPath();ctx.arc(-s*.35,-s*.42+i*s*.42,s*.04,0,7);ctx.fill();
  ctx.fillStyle='#475569';rr(-s*.1,-s*.46+i*s*.42,s*.45,s*.06,s*.03);ctx.fill();}ctx.restore();}
function fingerprint(x,y,s,p,col=K.tag){ctx.save();ctx.translate(x,y);ctx.strokeStyle=col;ctx.lineWidth=s*.035;ctx.lineCap='round';for(let i=1;i<=7;i++){const r=s*.07*i;ctx.beginPath();ctx.arc(0,s*.05*(i%2),r,Math.PI*(1.05+i*.02),Math.PI*(1.05+i*.02)+Math.PI*1.7*clamp(p*1.2-i*.05));ctx.stroke();}ctx.restore();}
function dashArrow(x0,y0,x1,y1,t,col){ctx.save();ctx.strokeStyle=col;ctx.lineWidth=8;ctx.setLineDash([24,18]);ctx.lineDashOffset=-t*80;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();ctx.setLineDash([]);
  const an=Math.atan2(y1-y0,x1-x0);ctx.fillStyle=col;ctx.translate(x1,y1);ctx.rotate(an);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(-34,-20);ctx.lineTo(-34,20);ctx.fill();ctx.restore();}
function buildScenes(){A={};
  A.weird=aw('weird',0);A.typo=aw('typo',0);A.fills=aw('fills',1);A.grab=aw('grab',1);A.server=aw("app's",2);A.random=aw('random',2);A.number=aw('number',2);
  A.android=aw('android',3);A.allowed=aw('allowed',3);A.eleven=aw('eleven',4);A.identity=aw("app's",4);A.spots=aw('spots',5);A.matching=aw('matching',5);A.zero=aw('zero',5);
  A.twist=aw('twist',6);A.fingerprint=aw('fingerprint',6);A.another=aw('another',6);A.never=aw('never',6);A.keyboard=aw('keyboard',7);A.you=aw('you',8,1);
  A.caller=aw('caller',9);A.scam=aw('scam',9);A.banks=aw('banks',9);A.junk=aw('junk',10);A.lock=aw('lock',10);A.strangers=aw('strangers',10);
  buildFromLines([sHook,sFill,sServer,sAndroid,sTag,sMatch,sTwist,sIphone,sYou,sScam,sPayoff],[1,0,0,0,0,0,1,0,0,0,1]);}
function sHook(t,a,b){studio(t,{zoom:lerp(1.12,1.03,eIO(prog(t,a,b-a))),dim:.15});photoHost(t,{x:800,y:800,sc:.98,poses:[[0,'point'],[A.typo-.4,'shrug']],exprs:[[0,'suspicious'],[A.typo-.4,'smirk']]});
  inAt(t,.05,p=>scaled(390,700,p,()=>smsCard(0,0,720,t,{hl:clamp(prog(t,A.weird,.7)),size:42})));
  inAt(t,A.typo-.1,p=>scaled(330,1000,p,()=>label(0,0,'NOT A TYPO',{size:58,col:K.tag,fg:'#fff'})));
  headline(t,'SEEN THIS CODE?',.05,{y:280,size:100,col:C.navy});dust(t);}
function sFill(t,a,b){bgStudio('#EDE9FE','#C4B5FD');bigPhone(330,900,720,(w,h)=>{ctx.font='600 30px Mont';ctx.fillStyle='#0F172A';ctx.textAlign='center';ctx.fillText('Enter OTP',0,-h*.28);otpBoxes(0,-h*.16,48,clamp(prog(t,a+.2,1.4))*6,t,a+.2,.2);
    if(t>a+1.6)tick(0,h*.02,40,clamp(prog(t,a+1.6,.4)));});
  inAt(t,a+.3,p=>label(330,1340,'FILLS ITSELF',{size:50,col:K.ok,fg:C.navy,a:clamp(p)}));
  inAt(t,A.grab-.4,p=>scaled(820,820,p,()=>{appIcon(0,0,190,K.bad,'?');cross(70,-70,50,clamp(prog(t,A.grab,.4)));}));
  inAt(t,A.grab,p=>label(820,1000,"OTHER APPS: NO",{size:46,col:K.bad,fg:'#fff',a:clamp(p)}));headline(t,'AUTO-FILL',a+.05,{y:300,col:K.tag,fg:'#fff',size:112});}
function sServer(t,a,b){bgDark();inAt(t,a+.05,p=>scaled(250,820,p,()=>server(0,0,240)));inAt(t,a+.15,p=>label(250,1020,"APP'S SERVER",{size:44,col:K.sky,fg:C.navy,a:clamp(p)}));
  inAt(t,A.random-.2,p=>scaled(540,620,p,()=>label(0,0,'RANDOM: '+CODE,{size:56,col:C.gold,fg:C.navy})));
  if(t>A.random)dashArrow(380,820,680,820,t,C.gold);inAt(t,A.number-.4,p=>scaled(830,840,p,()=>phone(0,0,380,{glow:.5})));
  inAt(t,A.number,p=>label(830,1100,'SMS TO YOUR NUMBER',{size:42,col:'#fff',fg:C.navy,a:clamp(p)}));headline(t,'YOU TAP LOG IN',a+.05,{y:300,col:K.sky,fg:C.navy,size:104});}
function sAndroid(t,a,b){bgStudio('#DCFCE7','#86EFAC');bigPhone(540,860,760,(w,h)=>{const cols=['#2563EB','#F97316','#DB2777','#0D9488','#7C3AED','#CA8A04'];
    for(let i=0;i<6;i++){const x=(i%3-1)*w*.3,y=-h*.22+Math.floor(i/3)*h*.2;appIcon(x,y,w*.2,cols[i],'abcdef'[i].toUpperCase(),{lock:t>A.allowed-.2?1:0});}
    ctx.fillStyle='#E2E8F0';rr(-w*.42,h*.15,w*.84,h*.22,20);ctx.fill();ctx.font='600 26px Mont';ctx.fillStyle='#334155';ctx.textAlign='center';ctx.fillText('YOUR MESSAGES',0,h*.27);});
  inAt(t,A.allowed,p=>scaled(540,1340,p,()=>label(0,0,'NO ACCESS TO ALL YOUR SMS',{size:50,col:C.navy})));headline(t,'BUT ON ANDROID...',a+.05,{y:300,col:'#166534',fg:'#fff',size:100});}
function sTag(t,a,b){bgDark();inAt(t,a+.05,p=>scaled(540,640,p,()=>smsCard(0,0,820,t,{hl:clamp(prog(t,A.eleven,.6)),size:40})));
  inAt(t,A.eleven,p=>{ctx.font='700 54px Mont';ctx.textAlign='center';const s=TAG.split('');s.forEach((c,i)=>{const pp=clamp(prog(t,A.eleven+i*.06,.3));ctx.globalAlpha=pp;ctx.fillStyle=K.tag;rr(540+(i-5)*74-32,880,64,84,12);ctx.fill();ctx.fillStyle='#fff';ctx.fillText(c,540+(i-5)*74,940);});ctx.globalAlpha=1;});
  inAt(t,A.eleven+.4,p=>label(540,1040,'11 CHARACTERS',{size:48,col:C.gold,fg:C.navy,a:clamp(p)}));
  inAt(t,A.identity-.2,p=>scaled(540,1260,p,()=>{label(-210,0,'APP NAME',{size:42,col:'#fff',fg:C.navy});label(0,0,'+',{size:42,col:'transparent',fg:'#fff'});label(230,0,'APP SIGNATURE',{size:42,col:'#fff',fg:C.navy});}));
  note(540,1360,'Hashed into a short tag by the app maker (Google SMS Retriever API)',{size:26,col:'rgba(255,255,255,.75)'});headline(t,'THE SECRET TAG',a+.05,{y:300,col:K.tag,fg:'#fff',size:108});}
function sMatch(t,a,b){bgStudio('#E0F2FE','#7DD3FC');const mx=540,my=760;inAt(t,a+.05,p=>scaled(mx,my,p,()=>{ctx.fillStyle='#0F172A';rr(-200,-90,400,180,30);ctx.fill();ctx.font='40px Anton';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('PLAY SERVICES',0,0);}));
  const apps=[[220,K.bad,'B'],[540,K.ok,'A'],[860,'#F97316','C']];apps.forEach(([x,c,l],i)=>inAt(t,a+.2+i*.1,p=>scaled(x,1120,p,()=>appIcon(0,0,170,c,l))));
  const mp=clamp(prog(t,A.spots,Math.max(.6,A.matching-A.spots+.3)));ctx.save();ctx.translate(540,lerp(560,1000,eIO(mp)));ctx.fillStyle=K.tag;rr(-90,-40,180,80,18);ctx.fill();ctx.font='34px Anton';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('SMS+TAG',0,2);ctx.restore();
  if(t>A.matching){tick(640,1030,40,clamp(prog(t,A.matching,.4)));cross(320,1030,36,clamp(prog(t,A.matching+.1,.4)));cross(960,1030,36,clamp(prog(t,A.matching+.1,.4)));}
  inAt(t,A.zero-.1,p=>scaled(540,1330,p,()=>bigText(0,0,'ZERO TYPING',120,K.ok,{stroke:C.navy})));headline(t,'TAG MATCHES APP',a+.05,{y:300,col:'#0369A1',fg:'#fff',size:104});}
function sTwist(t,a,b){studio(t,{zoom:1.05,dim:.15});photoHost(t,{x:780,y:780,sc:1.0,enter:a,poses:[[a,'point'],[A.another-.3,'explain']],exprs:[[a,'suspicious'],[A.fingerprint,'surprised'],[A.never-.2,'smirk']]});
  inAt(t,A.fingerprint-.3,p=>scaled(270,760,p,()=>{ctx.fillStyle='rgba(255,255,255,.92)';ctx.beginPath();ctx.arc(0,0,190,0,7);ctx.fill();fingerprint(0,0,300,clamp(prog(t,A.fingerprint-.2,1.2)));}));
  inAt(t,A.fingerprint,p=>label(270,1010,TAG,{size:44,col:K.tag,fg:'#fff',a:clamp(p)}));
  inAt(t,A.another,p=>label(270,1110,'OTHER APP = OTHER TAG',{size:38,col:'#fff',fg:C.navy,a:clamp(p)}));
  headline(t,t<A.fingerprint-.3?'THE TWIST':"APP'S FINGERPRINT",t<A.fingerprint-.3?a+.05:A.fingerprint-.3,{y:280,col:C.red,fg:'#fff',size:100});}
function sIphone(t,a,b){bgStudio('#F1F5F9','#CBD5E1');bigPhone(540,880,820,(w,h)=>{ctx.fillStyle='#CBD5E1';ctx.fillRect(-w/2,h*.08,w,h*.42);for(let r=0;r<3;r++)for(let c=0;c<9-r;c++){ctx.fillStyle='#fff';rr(-w*.45+c*w*.1+r*w*.05,h*.2+r*h*.08,w*.085,h*.06,8);ctx.fill();}
    const p=clamp(prog(t,A.keyboard-.5,.5));ctx.globalAlpha=p;ctx.fillStyle='#E2E8F0';ctx.fillRect(-w/2,h*.08,w,h*.1);ctx.font='600 26px Mont';ctx.fillStyle='#64748B';ctx.textAlign='center';ctx.fillText('From Messages',0,h*.115);
    ctx.font='700 40px Mont';ctx.fillStyle='#0F172A';ctx.fillText(CODE,0,h*.16);ctx.globalAlpha=1;ctx.font='600 30px Mont';ctx.fillStyle='#0F172A';ctx.fillText('Enter code',0,-h*.25);ctx.strokeStyle='#94A3B8';ctx.lineWidth=4;rr(-w*.35,-h*.2,w*.7,h*.08,14);ctx.stroke();});
  inAt(t,A.keyboard,p=>scaled(540,1360,p,()=>label(0,0,'CODE ABOVE THE KEYBOARD',{size:46,col:C.navy})));headline(t,'ON IPHONE',a+.05,{y:300,col:'#334155',fg:'#fff',size:112});}
function sYou(t,a,b){bgDark();const g=ctx.createRadialGradient(540,900,10,540,900,520);g.addColorStop(0,'rgba(255,255,255,.22)');g.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  inAt(t,a+.1,p=>scaled(540,780,p,()=>padlock(0,0,260,{col:K.tag,glow:.5})));
  inAt(t,A.you-.05,p=>scaled(540,1200,p,()=>bigText(0,0,'YOU.',240,C.gold,{stroke:'#0B0D1E'})));headline(t,'ONE WEAK SPOT',a+.05,{y:300,col:K.bad,fg:'#fff',size:108});}
function sScam(t,a,b){bgStudio('#FFE4E6','#FDA4AF');shake(t,a,.4,8);inAt(t,a+.05,p=>scaled(300,850,p,()=>bigPhone(0,0,560,(w,h)=>{ctx.fillStyle='#1E293B';ctx.fillRect(-w,-h,2*w,2*h);ctx.font='600 30px Mont';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('Unknown caller',0,-h*.2);
    ctx.fillStyle=K.ok;ctx.beginPath();ctx.arc(-w*.22,h*.3,36,0,7);ctx.fill();ctx.fillStyle=K.bad;ctx.beginPath();ctx.arc(w*.22,h*.3,36,0,7);ctx.fill();})));
  inAt(t,A.caller+.2,p=>bubble(740,640,520,120,'"Sir, tell me the OTP"',{size:38,a:clamp(p)}));
  inAt(t,A.scam-.2,p=>scaled(760,930,p,()=>bigText(0,0,'= SCAM',120,K.bad,{stroke:'#fff'})));
  inAt(t,A.banks-.2,p=>scaled(540,1320,p,()=>label(0,0,'BANKS NEVER ASK FOR OTP',{size:54,col:C.navy})));headline(t,'NEVER READ IT OUT',a+.05,{y:300,col:K.bad,fg:'#fff',size:100});}
function sPayoff(t,a,b){studio(t,{zoom:lerp(1.03,1.1,eIO(prog(t,a,b-a)))});photoHost(t,{x:540,y:740,sc:1.1,enter:a,poses:[[a,'explain'],[A.strangers-.5,'explainWide']],exprs:[[a,'happy'],[A.lock-.2,'serious'],[A.strangers-.3,'smirk']]});
  inAt(t,A.lock-.2,p=>scaled(180,760,p,()=>padlock(0,0,170,{col:K.tag,glow:.6})));
  if(t<A.lock-.3)headline(t,"WEIRD CODE ≠ JUNK".replace('≠',"ISN'T"),a+.05,{y:270,size:96,col:C.navy});else headline(t,"IT'S A LOCK.\nDON'T SHARE OTP",A.lock-.3,{y:270,col:C.gold,fg:C.navy,size:92});dust(t,'rgba(255,220,140,.7)',40);}
