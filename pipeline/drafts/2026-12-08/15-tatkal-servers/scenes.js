// ---------- reel 15: 10 AM Tatkal, inside IRCTC ----------
const T={b:'#1D4ED8',o:'#F97316',g:'#22C55E'};
function clock(x,y,s,t,hh=10,mm=0){ctx.save();ctx.translate(x,y);ctx.fillStyle='#fff';ctx.shadowColor='rgba(0,0,0,.3)';ctx.shadowBlur=30;ctx.beginPath();ctx.arc(0,0,s,0,7);ctx.fill();ctx.shadowBlur=0;
  ctx.strokeStyle=C.navy;ctx.lineWidth=s*.06;ctx.stroke();for(let i=0;i<12;i++){ctx.save();ctx.rotate(i*Math.PI/6);ctx.fillStyle=C.navy;ctx.fillRect(-s*.02,-s*.9,s*.04,s*.12);ctx.restore();}
  ctx.lineCap='round';ctx.strokeStyle=C.navy;ctx.lineWidth=s*.07;ctx.beginPath();ctx.moveTo(0,0);const ha=(hh%12+mm/60)/12*Math.PI*2;ctx.lineTo(Math.sin(ha)*s*.5,-Math.cos(ha)*s*.5);ctx.stroke();
  ctx.lineWidth=s*.045;ctx.beginPath();ctx.moveTo(0,0);const ma=mm/60*Math.PI*2;ctx.lineTo(Math.sin(ma)*s*.75,-Math.cos(ma)*s*.75);ctx.stroke();
  ctx.strokeStyle=C.red;ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(0,0);const sa=t*2;ctx.lineTo(Math.sin(sa)*s*.8,-Math.cos(sa)*s*.8);ctx.stroke();ctx.restore();}
function crowd(cx,cy,n,s,t,a){for(let i=0;i<n;i++){const x=cx+(i%9-4)*s*.5+(Math.floor(i/9)%2)*s*.25,y=cy+Math.floor(i/9)*s*.35;const q=prog(t,a+rand(i)*.5,.3);if(q<=0)continue;
  ctx.save();ctx.globalAlpha=q;figure(x,y,s*.6,['#F59E0B','#3B82F6','#EC4899','#10B981','#8B5CF6'][i%5]);ctx.restore();}}
function berth(x,y,w,h,col='#60A5FA',txt=''){ctx.save();ctx.fillStyle=col;rr(x-w/2,y-h/2,w,h,14);ctx.fill();ctx.fillStyle='rgba(255,255,255,.35)';rr(x-w/2+10,y-h/2+8,w*.3,h-16,10);ctx.fill();
  if(txt){ctx.fillStyle=C.navy;ctx.font='40px Anton';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(txt,x+w*.1,y);}ctx.restore();}
function bot(x,y,s,t){ctx.save();ctx.translate(x,y+Math.sin(t*6+x)*6);ctx.fillStyle='#7C3AED';rr(-s*.5,-s*.45,s,s*.8,s*.18);ctx.fill();ctx.fillStyle='#F0ABFC';ctx.beginPath();ctx.arc(-s*.2,-s*.1,s*.1,0,7);ctx.arc(s*.2,-s*.1,s*.1,0,7);ctx.fill();
  ctx.fillStyle='#fff';ctx.fillRect(-s*.03,-s*.75,s*.06,s*.3);ctx.beginPath();ctx.arc(0,-s*.78,s*.08,0,7);ctx.fill();ctx.restore();}
function cloud(x,y,s,col='#E0F2FE'){ctx.save();ctx.fillStyle=col;ctx.shadowColor='rgba(56,189,248,.6)';ctx.shadowBlur=50;ctx.beginPath();ctx.arc(x-s*.35,y,s*.3,0,7);ctx.arc(x,y-s*.18,s*.4,0,7);ctx.arc(x+s*.38,y,s*.3,0,7);ctx.rect(x-s*.35,y,s*.73,s*.3);ctx.fill();ctx.restore();}
function arrow(x0,y0,x1,y1,p,col){if(p<=0)return;const x=lerp(x0,x1,clamp(p)),y=lerp(y0,y1,clamp(p));ctx.save();ctx.strokeStyle=col;ctx.lineWidth=6;ctx.globalAlpha=.8;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x,y);ctx.stroke();ctx.restore();}
function buildScenes(){A={};
  A.ten=at('Ten');A.book=at('Book');A.inside=at('inside');A.click=at('click');A.all=at('all',0,wi('click'));A.record=at('record?');A.minute=at('minute.');
  A.hard=at('hard');A.seat=at('seat');A.two=at('two',0,wi('seat'));A.last=at('last');A.locks=at('locks');A.one=at('one',0,wi('locks'));A.wl=at('waiting');A.gone=at('gone');
  A.bots=at('bots.');A.faster=at('faster');A.july=at('July');A.aadhaar=at('Aadhaar');A.otp=at('OTP,');A.human=at("you're",0,wi('OTP,'));
  A.twist=at('twist.');A.y2010=at('2010.');A.cloud=at('cloud');A.lakh=at('lakh',0,wi('cloud'));A.tomorrow=at('tomorrow');A.internet=at('internet.');A.lock=at('lock.');
  buildFromLines([sHook,sRequests,sRecord,sOneSeat,sLock,sWaitlist,sBots,sOtp,sTwist,sCloud,sPayoff],[1,0,0,0,0,0,0,0,1,0,1]);}
function sHook(t,a,b){studio(t,{zoom:lerp(1.12,1.03,eIO(prog(t,a,b-a)))});photoHost(t,{x:790,y:770,sc:1.0,poses:[[0,'point'],[A.inside-.3,'explain']],exprs:[[0,'serious'],[A.book,'surprised']]});
  inAt(t,.1,p=>scaled(290,820,p,()=>clock(0,0,170,t,10,0)));inAt(t,A.book-.2,p=>scaled(290,1130,p,()=>label(0,0,'BOOK NOW',{size:64,col:T.o})));
  headline(t,t<A.inside-.4?'10:00:00 AM':'INSIDE IRCTC',t<A.inside-.4?.05:A.inside-.4,{y:260,size:104,col:t<A.inside-.4?C.red:T.b});dust(t);}
function sRequests(t,a,b){bgDark();crowd(540,1180,36,200,t,a);rack(540,780,320,360,t,1);
  for(let i=0;i<24;i++){const p=prog(t,A.click-.3+rand(i+3)*1.6,.6);const x0=150+rand(i)*780,y0=1100+rand(i+9)*200;arrow(x0,y0,540,640,p,i%2?'#38BDF8':C.gold);}
  inAt(t,A.all-.2,p=>label(540,480,'ALL AT ONCE',{size:56,col:C.red,a:clamp(p)}));headline(t,'EVERY CLICK = A REQUEST',a+.05,{y:300,col:C.gold,fg:C.navy,size:80});}
function sRecord(t,a,b){bgStudio('#DBEAFE','#93C5FD');stopwatch(540,800,210,clamp(prog(t,A.record,2.6)),T.b,'1 MIN');
  counter(540,1160,0,30155,t,A.record+.2,2.2,v=>Math.round(v).toLocaleString('en-IN'),150,T.b,{stroke:'#fff'});
  inAt(t,A.minute-.2,p=>label(540,1300,'TICKETS IN ONE MINUTE',{size:50,col:C.navy,a:clamp(p)}));note(540,1390,'IRCTC record: 12 March 2025, 10:01 AM',{size:28});
  headline(t,'THE RECORD',a+.05,{y:300,col:T.b,size:116});}
function sOneSeat(t,a,b){bgStudio('#FFEDD5','#FDBA74');ctx.save();ctx.fillStyle='#1E3A8A';rr(140,700,800,560,40);ctx.fill();ctx.restore();
  for(let r=0;r<3;r++)berth(540,800+r*170,600,120,r==1?C.gold:'#94A3B8',r==1?'LAST BERTH':'BOOKED');
  inAt(t,A.two-.3,p=>{figure(220,1400,150,'#3B82F6');figure(860,1400,150,'#EC4899');});
  headline(t,t<A.seat-.3?'NOT SPEED...':'1 SEAT, 2 PEOPLE',t<A.seat-.3?a+.05:A.seat-.3,{y:300,col:T.o,size:104});}
function sLock(t,a,b){bgDark();const L=prog(t,A.locks-.2,.5);berth(540,900,560,150,C.gold,'LAST BERTH');
  const gx=lerp(0,1,eOut(prog(t,A.last-.4,.7)));figure(lerp(-60,330,gx),1250,190,'#3B82F6');figure(lerp(1140,750,gx),1250,190,'#EC4899');
  arrow(330,1080,500,950,gx,'#3B82F6');arrow(750,1080,580,950,gx,'#EC4899');
  if(L>0){padlock(540,720,120,{col:C.gold,glow:L});}inAt(t,A.one-.3,p=>{tick(330,1420,46,p);cross(750,1420,46,p);label(540,1560-80,'ONLY ONE WINS',{size:50,col:T.g,a:clamp(p)});});
  headline(t,'THE SEAT LOCK',a+.05,{y:300,col:C.gold,fg:C.navy,size:110});}
function sWaitlist(t,a,b){bgStudio('#FCE7F3','#F9A8D4');paper(540,950,520,640,-.05,5,null);
  inAt(t,A.wl-.2,p=>scaled(540,900,p,()=>{bigText(0,0,'WL 17',150,C.red,{stroke:'#fff'});}));
  inAt(t,A.gone-.3,p=>label(540,1330,'"SEATS GONE IN SECONDS"',{size:52,col:C.navy,a:clamp(p)}));headline(t,'THE OTHER PERSON',a+.05,{y:300,col:'#BE185D',size:100});}
function sBots(t,a,b){bgDark();for(let i=0;i<5;i++)inAt(t,A.bots-.3+i*.12,p=>scaled(160+i*190,850+(i%2)*120,p,()=>bot(0,0,130,t)));
  inAt(t,A.faster-.3,p=>{figure(540,1350,180,'#F59E0B');label(540,1420,'HUMAN: TOO SLOW',{size:44,col:C.red,a:clamp(p)});});
  headline(t,'THE BOTS',a+.05,{y:300,col:'#7C3AED',fg:'#fff',size:116});}
function sOtp(t,a,b){bgStudio('#DCFCE7','#86EFAC');phone(540,960,620,{screen:'#F8FAFC'});ctx.save();ctx.fillStyle='#F8FAFC';rr(395,700,290,520,30);ctx.fill();ctx.restore();
  inAt(t,A.aadhaar-.2,p=>scaled(540,820,p,()=>label(0,0,'AADHAAR ✓',{size:46,col:T.b})));
  inAt(t,A.otp-.3,p=>scaled(540,960,p,()=>{ctx.font='70px Anton';ctx.fillStyle=C.navy;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('OTP 4 8 2 9',0,0);}));
  inAt(t,A.human-.2,p=>scaled(540,1110,p,()=>tick(0,0,50,p)));inAt(t,A.july-.2,p=>label(540,1360,'SINCE JULY 2025',{size:56,col:'#15803D',a:clamp(p)}));
  headline(t,'PROVE YOU ARE HUMAN',a+.05,{y:300,col:'#15803D',fg:'#fff',size:90});}
function sTwist(t,a,b){studio(t,{zoom:1.05,dim:.1});photoHost(t,{x:770,y:770,sc:1.02,enter:a,poses:[[a,'point'],[A.y2010-.3,'shrug']],exprs:[[a,'suspicious'],[A.y2010,'surprised']]});
  inAt(t,A.y2010-.4,p=>scaled(290,900,p,()=>{rack(0,160,220,320,t,2);label(0,240,'BUILT IN 2010',{size:46,col:C.red});}));
  headline(t,'THE TWIST',a+.05,{y:290,col:C.red,size:110});}
function sCloud(t,a,b){bgDark();cloud(540,760,420);
  counter(540,1080,32000,150000,t,A.lakh-.4,1.8,v=>Math.round(v).toLocaleString('en-IN'),140,'#38BDF8',{stroke:'#0B0D1E'});
  inAt(t,A.lakh,p=>label(540,1240,'BOOKINGS A MINUTE',{size:50,col:C.gold,a:clamp(p)}));note(540,1340,'Now ~32,000. Target from PIB, Aug 2026; rollout in phases.',{size:26,col:'rgba(255,255,255,.75)'});
  headline(t,'THE NEW SYSTEM',a+.05,{y:300,col:'#0EA5E9',fg:'#fff',size:110});}
function sPayoff(t,a,b){studio(t,{zoom:lerp(1.03,1.1,eIO(prog(t,a,b-a)))});photoHost(t,{x:770,y:760,sc:1.05,enter:a,poses:[[a,'explain'],[A.internet,'explainWide']],exprs:[[a,'happy'],[A.internet,'smirk']]});
  inAt(t,a+.1,p=>scaled(290,800,p,()=>clock(0,0,140,t,10,0)));inAt(t,A.lock-.5,p=>scaled(290,1110,p,()=>padlock(0,0,130,{col:C.gold,glow:.8})));
  if(t<A.internet)headline(t,'NOT YOUR INTERNET',A.tomorrow-.2,{y:270,size:96,col:C.navy});else headline(t,'LAKHS OF PEOPLE,\nONE LOCK',A.internet,{y:250,size:92,col:C.gold,fg:C.navy});dust(t,'rgba(255,220,140,.7)',40);}
