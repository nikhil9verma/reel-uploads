// ---------- reel 11: YouTube stops paying fully AI songs ----------
const K={yt:'#E11D48',pool:'#38BDF8',ai:'#A855F7'};
function note8(x,y,s,col){ctx.save();ctx.translate(x,y);ctx.fillStyle=col;ctx.beginPath();ctx.ellipse(0,0,s*.32,s*.24,-.4,0,7);ctx.fill();ctx.fillRect(s*.22,-s*.95,s*.09,s*.95);ctx.beginPath();ctx.moveTo(s*.31,-s*.95);ctx.quadraticCurveTo(s*.7,-s*.7,s*.55,-s*.35);ctx.lineTo(s*.31,-s*.62);ctx.fill();ctx.restore();}
function robot(x,y,s){ctx.save();ctx.translate(x,y);ctx.fillStyle=K.ai;rr(-s*.5,-s*.45,s,s*.8,s*.18);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(-s*.2,-s*.1,s*.11,0,7);ctx.arc(s*.2,-s*.1,s*.11,0,7);ctx.fill();ctx.fillRect(-s*.03,-s*.75,s*.06,s*.3);ctx.beginPath();ctx.arc(0,-s*.78,s*.08,0,7);ctx.fill();ctx.restore();}
function pool(x,y,w,h,lvl,t){ctx.save();ctx.fillStyle='#0F172A';rr(x-w/2,y-h/2,w,h,40);ctx.fill();ctx.beginPath();rr(x-w/2,y-h/2,w,h,40);ctx.clip();ctx.fillStyle=K.pool;ctx.beginPath();const top=y+h/2-h*lvl;ctx.moveTo(x-w/2,top);
  for(let i=0;i<=20;i++)ctx.lineTo(x-w/2+i*w/20,top+Math.sin(t*3+i*.8)*8);ctx.lineTo(x+w/2,y+h/2);ctx.lineTo(x-w/2,y+h/2);ctx.fill();ctx.restore();}
function buildScenes(){A={};
  A.ai=at('ai');A.ban=at('ban');A.pool=at('pool');A.split=at('split');A.hundred=at('hundred');A.seconds=at('seconds');A.slice=at('slice');A.dec=at('fourth');A.none=at('none');
  A.ads=at('ads');A.tool=at('tool');A.voice=at("singer's");A.ninth=at('ninth');A.warner=at('warner');A.suing=at('suing');A.sing=at('sing');A.money=at('money',0,wi('sing'));
  buildFromLines([sHook,sPool,sSubs,sFlood,sVerdict,sTwist,sDetect,sTidal,sLabels,sPayoff],[1,0,0,0,0,1,0,0,0,1]);}
function sHook(t,a,b){studio(t,{zoom:lerp(1.12,1.03,eIO(prog(t,a,b-a)))});photoHost(t,{x:770,y:760,sc:1.05,poses:[[0,'point'],[A.ban-.3,'shrug']],exprs:[[0,'surprised'],[A.ban,'smirk']]});
  inAt(t,.15,p=>scaled(300,960,p,()=>{glassPanel(-210,-240,420,480,1);robot(0,-40,180);note8(90,120,90,K.ai);cross(-110,130,46,prog(t,A.ai,.4));}));
  headline(t,t<A.ban-.3?'NO MORE PAY\nFOR AI SONGS':'BUT NOT BANNED',t<A.ban-.3?.05:A.ban-.3,{y:260,size:92,col:t<A.ban-.3?K.yt:C.navy});dust(t);}
function sPool(t,a,b){bgStudio('#E0F2FE','#7DD3FC');pool(540,1000,700,520,lerp(.2,.75,eOut(prog(t,a+.2,1.6))),t);
  for(let i=0;i<6;i++){const q=prog(t,a+.2+i*.25,.7);if(q>0&&q<1){ctx.save();ctx.globalAlpha=1-q;ctx.font='70px Anton';ctx.fillStyle='#16A34A';ctx.textAlign='center';ctx.fillText('₹',260+i*110,lerp(520,820,q));ctx.restore();}}
  if(t>A.split-.2)for(let i=0;i<5;i++)inAt(t,A.split-.2+i*.12,p=>scaled(220+i*160,1380,p,()=>{note8(0,0,90,C.navy);}));
  headline(t,'ONE GIANT POOL',a+.05,{y:300,col:'#0369A1',size:104});}
function sSubs(t,a,b){bgDark();const n=Math.floor(eOut(prog(t,a+.1,1.4))*600);for(let i=0;i<n;i++){ctx.fillStyle=i%7?'#38BDF8':'#FFC83D';ctx.fillRect(110+(i%30)*29,560+Math.floor(i/30)*38,20,26);}
  counter(540,1260,0,150,t,A.hundred-.3,1,v=>Math.round(v)+'M+',190,'#fff',{stroke:'#0B0D1E'});note(540,1370,'Premium + Music subscribers (YouTube, Oct 2026)',{size:26,col:'rgba(255,255,255,.7)'});
  headline(t,'PAYING IN',a+.05,{y:300,col:'#0369A1',size:110});}
function sFlood(t,a,b){bgStudio('#F3E8FF','#C4B5FD');robot(540,760,220);
  for(let i=0;i<14;i++){const q=prog(t,A.seconds-.4+i*.15,1.4);if(q>0)note8(lerp(540,120+rand(i)*840,q),lerp(820,1150+rand(i+5)*250,q),70,K.ai);}
  if(t>A.slice-.3){pool(540,1420,560,240,.55,t);inAt(t,A.slice-.1,p=>label(540,1600,'A SLICE FROM REAL ARTISTS',{size:44,col:K.yt,a:clamp(p)}));}
  headline(t,'SONGS IN SECONDS',a+.05,{y:300,col:'#6B21A8',size:100});}
function sVerdict(t,a,b){bgStudio('#FFE4E6','#FDA4AF');inAt(t,A.dec-.3,p=>label(540,560,'DECEMBER 4',{size:60,col:C.navy,a:clamp(p)}));
  pool(540,1050,600,420,.6,t);inAt(t,A.none-.3,p=>scaled(540,1050,p,()=>{robot(0,0,200);cross(130,-120,60,prog(t,A.none,.4));}));
  headline(t,'THE NEW RULE',a+.05,{y:300,col:K.yt,size:110});}
function sTwist(t,a,b){studio(t,{zoom:1.05,dim:.1});photoHost(t,{x:760,y:770,sc:1.02,enter:a,poses:[[a,'point'],[A.tool-.3,'explain']],exprs:[[a,'suspicious'],[A.ads,'smirk'],[A.tool,'happy']]});
  inAt(t,A.ads-.2,p=>scaled(300,780,p,()=>{label(0,0,'ADS: STILL PAID*',{size:50,col:'#16A34A'});}));
  inAt(t,A.tool-.3,p=>scaled(300,1060,p,()=>{label(0,0,'AI AS A TOOL: PAID',{size:46,col:C.blue});}));
  note(300,1180,'*if they pass originality rules',{size:26});headline(t,'THE TWIST',a+.05,{y:290,col:C.red,size:110});}
function sDetect(t,a,b){bgDark();ctx.save();ctx.strokeStyle='#38BDF8';ctx.lineWidth=6;ctx.beginPath();for(let x=80;x<1000;x+=6){const y=900+Math.sin(x*.05+t*6)*90*Math.sin(x*.006)*Math.sin(t*2+x*.01);x==80?ctx.moveTo(x,y):ctx.lineTo(x,y);}ctx.stroke();ctx.restore();
  const sx=lerp(80,1000,(t-a)/(b-a));ctx.fillStyle='rgba(255,200,61,.25)';ctx.fillRect(sx-30,700,60,400);
  inAt(t,A.voice-.2,p=>label(540,1240,'AI VOICE COPY DETECTED',{size:54,col:C.red,a:clamp(p)}));headline(t,'VOICE DETECTOR',a+.05,{y:300,col:'#0369A1',fg:'#fff',size:104});}
function sTidal(t,a,b){bgStudio('#E5E7EB','#9CA3AF');robot(540,950,260);inAt(t,A.ninth-.3,p=>{ctx.save();ctx.translate(540,950);ctx.rotate(-.2);ctx.scale(p,p);ctx.strokeStyle=C.red;ctx.lineWidth=14;rr(-270,-90,540,180,20);ctx.stroke();ctx.font='110px Anton';ctx.fillStyle=C.red;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('BANNED',0,8);ctx.restore();});
  inAt(t,a+.3,p=>label(540,1300,'TIDAL · FROM DEC 9',{size:56,col:C.navy,a:clamp(p)}));headline(t,'OTHERS WENT FURTHER',a+.05,{y:300,size:92});}
function sLabels(t,a,b){bgDark();inAt(t,A.warner-.2,p=>scaled(300,820,p,()=>{bubble(0,0,380,130,'WARNER',{size:60});label(0,150,'PARTNER',{size:44,col:'#16A34A'});}));
  inAt(t,A.suing-.6,p=>scaled(780,820,p,()=>{bubble(0,0,420,170,'UNIVERSAL\n+ SONY',{size:54,col:'#FDE68A',tail:-1});label(0,170,'SUING',{size:44,col:C.red});}));
  inAt(t,A.warner+.3,p=>scaled(540,1250,p,()=>{robot(0,0,160);label(0,140,'SUNO',{size:50,col:K.ai});}));
  headline(t,'LABELS SPLIT',a+.05,{y:300,col:K.ai,fg:'#fff',size:110});}
function sPayoff(t,a,b){studio(t,{zoom:lerp(1.03,1.1,eIO(prog(t,a,b-a)))});photoHost(t,{x:540,y:740,sc:1.1,enter:a,poses:[[a,'explain'],[A.money-1,'explainWide']],exprs:[[a,'happy'],[A.money-1,'excited']]});
  if(t<A.money-1.2)headline(t,'AI CAN STILL SING',A.sing-.4,{y:290,size:100,col:K.ai,fg:'#fff'});else headline(t,'BUT NOT FOR\nYOUR MONEY',A.money-1.2,{y:270,col:C.gold,fg:C.navy,size:100});dust(t,'rgba(255,220,140,.7)',40);}
