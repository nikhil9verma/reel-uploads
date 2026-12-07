// ---------- reel 12: one OpenAI report hit Korea's market ----------
const K={kr:'#2563EB',ai:'#10B981',dn:'#EF4444'};
function newspaper(x,y,s,head,p){ctx.save();ctx.translate(x,y);ctx.rotate((1-p)*3);ctx.scale(p,p);ctx.fillStyle='#F5F5F4';ctx.shadowColor='rgba(0,0,0,.4)';ctx.shadowBlur=40;ctx.fillRect(-s/2,-s*.65,s,s*1.3);ctx.shadowBlur=0;
  ctx.fillStyle='#111';ctx.font=`${s*.1}px Anton`;ctx.textAlign='center';head.split('\n').forEach((l,i)=>ctx.fillText(l,0,-s*.4+i*s*.12));ctx.fillStyle='#BDBDBD';for(let i=0;i<8;i++)ctx.fillRect(-s*.4,-s*.05+i*s*.07,s*(i%3?.8:.6),s*.03);ctx.restore();}
function server(x,y,s,lit){ctx.save();ctx.translate(x,y);ctx.fillStyle='#1F2937';rr(-s*.4,-s*.6,s*.8,s*1.2,s*.06);ctx.fill();for(let i=0;i<6;i++){ctx.fillStyle='#374151';rr(-s*.33,-s*.52+i*s*.18,s*.66,s*.13,s*.03);ctx.fill();ctx.fillStyle=lit&&((i+Math.floor(lit*7))%3==0)?'#22C55E':'#4B5563';ctx.beginPath();ctx.arc(s*.24,-s*.455+i*s*.18,s*.025,0,7);ctx.fill();}ctx.restore();}
function buildScenes(){A={};
  A.five=at('five');A.fifty=at('fifty');A.huge=at('huge');A.twenty=at('twenty');A.months=at('months');A.why=at('why');A.samsung=at('samsung');A.chips=at('chips');
  A.seven=at('seven');A.y2030=at('2030');A.kospi=at('kospi');A.six=at('six');A.soft=at('softbank');A.hasnt=at("hasn't");A.april=at('april');A.few=at('few');A.feel=at('feel');
  buildFromLines([sHook,sReport,sMiss,sKorea,sDeals,sCrash,sTwist,sBoom,sPayoff],[1,0,0,0,0,0,1,0,1]);}
function sHook(t,a,b){studio(t,{zoom:lerp(1.12,1.03,eIO(prog(t,a,b-a)))});photoHost(t,{x:770,y:760,sc:1.05,poses:[[0,'point'],[A.five-.3,'shock']],exprs:[[0,'serious'],[A.five,'surprised']]});
  inAt(t,.15,p=>newspaper(300,900,380,'ONE\nREPORT',p));inAt(t,A.five-.2,p=>scaled(300,1250,p,()=>label(0,0,'KOSPI −5%',{size:72,col:K.dn})));
  headline(t,'ONE REPORT.\nONE COMPANY.',.05,{y:260,size:92});dust(t);}
function sReport(t,a,b){bgDark();inAt(t,a+.05,p=>newspaper(540,800,520,'OPENAI\nSALES',p));
  counter(540,1300,0,50,t,A.fifty-.3,1,v=>'$'+Math.round(v)+'B / YEAR',130,'#fff',{stroke:'#0B0D1E'});note(540,1420,'Annualised revenue, as reported by the WSJ (Dec 3); OpenAI has not confirmed',{size:24,col:'rgba(255,255,255,.7)'});
  headline(t,'THE REPORT',a+.05,{y:300,col:K.ai,fg:'#fff',size:110});}
function sMiss(t,a,b){bgStudio('#F1F5F9','#CBD5E1');const p=eOut(prog(t,a+.2,1));const base=1300;
  ctx.fillStyle='#94A3B8';rr(330,base-600,160,600,16);ctx.fill();label(410,base+60,'TARGET',{size:40,col:'#475569'});
  ctx.fillStyle=K.ai;const h=480*p;rr(590,base-h,160,h,16);ctx.fill();label(670,base+60,'ACTUAL',{size:40,col:K.ai});
  ctx.setLineDash([14,10]);ctx.strokeStyle=K.dn;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(300,base-600);ctx.lineTo(800,base-600);ctx.stroke();ctx.setLineDash([]);
  inAt(t,A.twenty-.2,pp=>scaled(670,base-640,pp,()=>label(0,0,'~20% SHORT',{size:52,col:K.dn})));inAt(t,A.months-.3,pp=>label(540,1500,'BARELY UP IN 2 MONTHS',{size:48,col:C.navy,a:clamp(pp)}));
  headline(t,t<A.huge+.4?'SOUNDS HUGE...':'BUT IT MISSED',t<A.huge+.4?a+.05:A.huge+.4,{y:300,col:t<A.huge+.4?K.ai:K.dn,fg:'#fff',size:104});}
function sKorea(t,a,b){bgDark();inAt(t,A.samsung-.2,p=>scaled(320,850,p,()=>{chip(0,0,150,K.kr,1);label(0,170,'SAMSUNG',{size:44,col:K.kr});}));
  inAt(t,A.samsung+.4,p=>scaled(760,850,p,()=>{chip(0,0,150,'#F97316',1);label(0,170,'SK HYNIX',{size:44,col:'#F97316'});}));
  inAt(t,A.chips-.1,p=>scaled(540,1300,p,()=>{server(-120,0,240,t);server(120,0,240,t+.3);}));
  headline(t,'WHY KOREA CARES',a+.05,{y:300,col:K.kr,fg:'#fff',size:100});}
function sDeals(t,a,b){bgStudio('#ECFDF5','#6EE7B7');counter(540,820,0,750,t,A.seven-.3,1.4,v=>'$'+Math.round(v)+' BILLION',140,C.navy,{});
  const n=Math.floor(eOut(prog(t,A.seven,2))*24);for(let i=0;i<n;i++)server(150+(i%8)*112,1130+Math.floor(i/8)*170,110,t+i);
  inAt(t,A.y2030-.2,p=>label(540,1020,'COMPUTING DEALS THROUGH 2030',{size:46,col:'#065F46',a:clamp(p)}));note(540,440,'Figure as reported by Bloomberg',{size:26});
  headline(t,'BIG PROMISES',a+.05,{y:300,col:'#065F46',size:110});}
function sCrash(t,a,b){bgDark();const fl=.5+.5*Math.sin(t*12);ctx.fillStyle=`rgba(239,68,68,${.15*fl})`;ctx.fillRect(0,0,W,H);
  lineChart(140,600,800,420,[.6,.7,.75,.85,.8,.55,.35,.25,.2],prog(t,A.kospi-.3,1.4),K.dn);
  inAt(t,A.kospi,p=>label(540,1110,'KOSPI  −5.0%',{size:70,col:K.dn,a:clamp(p)}));inAt(t,A.six-.6,p=>label(540,1250,'SAMSUNG · SK HYNIX  −6%+',{size:50,col:'#7F1D1D',a:clamp(p)}));
  inAt(t,A.soft,p=>label(540,1380,'SOFTBANK: +15% GAIN GONE',{size:50,col:'#7F1D1D',a:clamp(p)}));shake(t,A.kospi,.4,10);
  headline(t,'FRIDAY, DEC 4',a+.05,{y:300,col:K.dn,fg:'#fff',size:104});}
function sTwist(t,a,b){studio(t,{zoom:1.05,dim:.12});photoHost(t,{x:760,y:770,sc:1.02,enter:a,poses:[[a,'point'],[A.april-.3,'explain']],exprs:[[a,'suspicious'],[A.april,'serious']]});
  inAt(t,A.hasnt-.2,p=>scaled(300,780,p,()=>{newspaper(0,0,260,'$50B?',1);ctx.font='150px Anton';ctx.fillStyle=C.gold;ctx.textAlign='center';ctx.fillText('?',100,-60);}));
  inAt(t,A.april-.3,p=>scaled(300,1150,p,()=>label(0,0,'APRIL SCARE: FADED',{size:46,col:C.blue})));headline(t,'THE TWIST',a+.05,{y:290,col:C.red,size:110});}
function sBoom(t,a,b){bgStudio('#FEF3C7','#FCD34D');const p=eOut(prog(t,a+.1,.8));ctx.fillStyle=C.navy;ctx.beginPath();ctx.moveTo(540,1350);ctx.lineTo(470,1350-0);ctx.lineTo(540,1350);ctx.fill();
  ctx.save();ctx.translate(540,1250);ctx.rotate(Math.sin(t*2.5)*.06);ctx.fillStyle='#1F2937';ctx.fillRect(-380,-20,760,30);for(let i=0;i<5;i++){ctx.fillStyle=[K.kr,'#F97316',K.ai,'#A855F7','#64748B'][i];rr(-360+i*150,-20-160*p,120,160*p,12);ctx.fill();}ctx.restore();
  ctx.fillStyle=C.navy;ctx.beginPath();ctx.moveTo(540,1265);ctx.lineTo(500,1400);ctx.lineTo(580,1400);ctx.closePath();ctx.fill();
  inAt(t,A.few-.2,p=>label(540,1440,'RESTING ON A FEW CUSTOMERS',{size:48,col:C.navy,a:clamp(p)}));headline(t,'THE AI BOOM',a+.05,{y:300,size:110});}
function sPayoff(t,a,b){studio(t,{zoom:lerp(1.03,1.1,eIO(prog(t,a,b-a)))});photoHost(t,{x:540,y:740,sc:1.1,enter:a,poses:[[a,'explain'],[A.feel-.6,'explainWide']],exprs:[[a,'serious'],[A.feel-.6,'excited']]});
  if(t<A.feel-.8)headline(t,'ONE SLOW MONTH...',a+.05,{y:290,size:100});else headline(t,'THE WHOLE WORLD\nFEELS IT',A.feel-.8,{y:270,col:C.gold,fg:C.navy,size:100});dust(t,'rgba(255,220,140,.7)',40);}
