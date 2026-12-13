// ---------- reel 35: how the "I'm not a robot" checkbox decides you're human ----------
const K={ok:'#22C55E',bad:'#F43F5E',blue:'#3B82F6',eye:'#A78BFA',cookie:'#D97706',win:'#F8FAFC'};
const aw=(w,li,last=0)=>{let r=null;for(const x of WORDS)if(x[3]===li&&norm(x[0])===norm(w)){r=x[1];if(!last)return r;}if(r!==null)return r;console.error('anchor missing',w,li);return LS(li);};
function browserWin(x,y,w,h,fn){ctx.save();ctx.translate(x,y);ctx.shadowColor='rgba(0,0,0,.3)';ctx.shadowBlur=36;ctx.fillStyle=K.win;rr(-w/2,-h/2,w,h,24);ctx.fill();ctx.shadowBlur=0;
  ctx.fillStyle='#E2E8F0';rr(-w/2,-h/2,w,70,24);ctx.fill();ctx.fillRect(-w/2,-h/2+40,w,30);['#F87171','#FBBF24','#34D399'].forEach((c,i)=>{ctx.fillStyle=c;ctx.beginPath();ctx.arc(-w/2+40+i*34,-h/2+35,11,0,7);ctx.fill();});
  ctx.fillStyle='#fff';rr(-w/2+150,-h/2+16,w-190,38,19);ctx.fill();ctx.save();ctx.beginPath();ctx.rect(-w/2,-h/2+70,w,h-70);ctx.clip();fn&&fn(w,h);ctx.restore();ctx.restore();}
function checkbox(x,y,s,{checked=0,spin=0,t=0}={}){ctx.save();ctx.translate(x,y);ctx.fillStyle='#fff';ctx.strokeStyle='#CBD5E1';ctx.lineWidth=4;rr(-s*1.9,-s*.75,s*3.8,s*1.5,s*.12);ctx.fill();ctx.stroke();
  const bx=-s*1.45;if(spin&&!checked){ctx.strokeStyle=K.blue;ctx.lineWidth=s*.08;ctx.beginPath();ctx.arc(bx+s*.3,0,s*.28,t*8,t*8+4.5);ctx.stroke();}
  else{ctx.strokeStyle='#94A3B8';ctx.lineWidth=s*.06;rr(bx,-s*.3,s*.6,s*.6,s*.06);ctx.stroke();}
  if(checked)tick(bx+s*.3,0,s*.55,checked,K.ok);
  ctx.fillStyle='#1E293B';ctx.font=`600 ${s*.32}px Mont`;ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillText("I'm not a robot",bx+s*.85,0);ctx.restore();}
function cursor(x,y,s,col='#111827'){ctx.save();ctx.translate(x,y);ctx.fillStyle=col;ctx.strokeStyle='#fff';ctx.lineWidth=s*.06;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,s);ctx.lineTo(s*.28,s*.74);ctx.lineTo(s*.48,s*1.1);ctx.lineTo(s*.62,s*1.03);ctx.lineTo(s*.42,s*.68);ctx.lineTo(s*.75,s*.68);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();}
function eye(x,y,s,t){ctx.save();ctx.translate(x,y);ctx.fillStyle='#fff';ctx.beginPath();ctx.ellipse(0,0,s,s*.55,0,0,7);ctx.fill();ctx.strokeStyle=K.eye;ctx.lineWidth=s*.08;ctx.stroke();
  const lx=Math.sin(t*1.7)*s*.3;ctx.fillStyle=K.eye;ctx.beginPath();ctx.arc(lx,0,s*.32,0,7);ctx.fill();ctx.fillStyle='#1E1B4B';ctx.beginPath();ctx.arc(lx,0,s*.15,0,7);ctx.fill();ctx.restore();}
function robot(x,y,s){ctx.save();ctx.translate(x,y);ctx.fillStyle='#94A3B8';rr(-s*.5,-s*.45,s,s*.8,s*.15);ctx.fill();ctx.fillStyle='#0F172A';rr(-s*.38,-s*.3,s*.76,s*.36,s*.1);ctx.fill();
  ctx.fillStyle='#F43F5E';ctx.beginPath();ctx.arc(-s*.17,-s*.12,s*.08,0,7);ctx.arc(s*.17,-s*.12,s*.08,0,7);ctx.fill();ctx.strokeStyle='#94A3B8';ctx.lineWidth=s*.06;ctx.beginPath();ctx.moveTo(0,-s*.45);ctx.lineTo(0,-s*.62);ctx.stroke();
  ctx.fillStyle='#F59E0B';ctx.beginPath();ctx.arc(0,-s*.66,s*.07,0,7);ctx.fill();ctx.restore();}
function cookieIcon(x,y,s){ctx.save();ctx.translate(x,y);ctx.fillStyle=K.cookie;ctx.beginPath();ctx.arc(0,0,s,0,7);ctx.fill();ctx.fillStyle='#78350F';[[-.4,-.3],[.3,-.45],[.1,.1],[-.35,.4],[.45,.35],[-.05,-.6]].forEach(([a,b])=>{ctx.beginPath();ctx.arc(a*s,b*s,s*.11,0,7);ctx.fill();});ctx.restore();}
function meter(x,y,w,v,col){ctx.save();ctx.fillStyle='rgba(255,255,255,.15)';rr(x-w/2,y-30,w,60,30);ctx.fill();ctx.fillStyle=col;rr(x-w/2,y-30,Math.max(60,w*clamp(v)),60,30);ctx.fill();ctx.restore();}
function busIcon(x,y,s){ctx.save();ctx.translate(x,y);ctx.fillStyle='#F59E0B';rr(-s*.45,-s*.3,s*.9,s*.55,s*.08);ctx.fill();ctx.fillStyle='#BAE6FD';for(let i=0;i<3;i++){rr(-s*.38+i*s*.27,-s*.22,s*.2,s*.18,s*.03);ctx.fill();}ctx.fillStyle='#1F2937';ctx.beginPath();ctx.arc(-s*.25,s*.27,s*.09,0,7);ctx.arc(s*.25,s*.27,s*.09,0,7);ctx.fill();ctx.restore();}
function tLight(x,y,s){ctx.save();ctx.translate(x,y);ctx.fillStyle='#1F2937';rr(-s*.16,-s*.42,s*.32,s*.72,s*.06);ctx.fill();['#EF4444','#F59E0B','#22C55E'].forEach((c,i)=>{ctx.fillStyle=c;ctx.beginPath();ctx.arc(0,-s*.29+i*s*.22,s*.08,0,7);ctx.fill();});ctx.fillRect(-s*.03,s*.3,s*.06,s*.15);ctx.restore();}
function tree(x,y,s){ctx.save();ctx.translate(x,y);ctx.fillStyle='#16A34A';ctx.beginPath();ctx.arc(0,-s*.1,s*.3,0,7);ctx.fill();ctx.fillStyle='#78350F';ctx.fillRect(-s*.05,s*.1,s*.1,s*.25);ctx.restore();}
function buildScenes(){A={};
  A.box=aw('box',0);A.human=aw('human',0);A.watching=aw('watching',0);A.clicked=aw('clicked',0);
  A.robot=aw('robot',1);A.any=aw('any',1);A.loads=aw('loads',2);A.hidden=aw('hidden',2);A.browser=aw('browser',2);A.behaves=aw('behaves',2);
  A.risk=aw('risk',3);A.before=aw('before',3);A.during=aw('during',3);A.after=aw('after',3);
  A.cookie=aw('cookie',4);A.knows=aw('knows',4);A.human4=aw('human',4);A.high=aw('high',5);A.green=aw('green',5);
  A.low=aw('low',6);A.puzzle=aw('puzzle',6);A.bus=aw('bus',6);A.traffic=aw('traffic',6);
  A.twist=aw('twist',7);A.study=aw('study',7);A.new=aw('new',7);A.nine=aw('nine',7);A.zero=aw('zero',7);
  A.changed=aw('changed',8);A.skip=aw('skip',8);A.silently=aw('silently',8);A.never=aw('never',9);A.you=aw('you',9);A.opened=aw('opened',9);
  buildFromLines([sHook,sBox,sHidden,sRisk,sCookie,sHigh,sLow,sTwist,sSilent,sPayoff],[1,0,0,0,0,0,0,1,0,1]);}
function sHook(t,a,b){studio(t,{zoom:lerp(1.12,1.03,eIO(prog(t,a,b-a))),dim:.15});photoHost(t,{x:820,y:800,sc:.98,poses:[[0,'point'],[A.watching-.3,'shrug']],exprs:[[0,'happy'],[A.watching,'suspicious']]});
  inAt(t,.05,p=>scaled(320,780,p,()=>checkbox(0,0,120,{checked:clamp(prog(t,A.human-.3,.3))})));
  inAt(t,A.watching-.2,p=>scaled(320,560,p,()=>eye(0,0,90,t)));
  headline(t,t<A.watching-.2?'ARE YOU HUMAN?':'IT WATCHED FIRST',.05,{y:280,size:108,col:C.navy});dust(t);}
function sBox(t,a,b){bgDark();scaled(540,700,1,()=>checkbox(0,0,190,{checked:clamp(prog(t,A.robot,.4))}));
  const cp=eIO(clamp(prog(t,a,Math.max(.5,A.robot-a))));cursor(lerp(900,300,cp),lerp(1100,700,cp),80);
  inAt(t,A.any-.2,p=>scaled(540,1100,p,()=>robot(0,0,240)));
  inAt(t,A.any,p=>scaled(540,1330,p,()=>label(0,0,'ANY BOT CAN CLICK',{size:56,col:K.bad,fg:'#fff'})));
  headline(t,'A TICK PROVES NOTHING',a+.05,{y:300,col:K.bad,fg:'#fff',size:92});}
function sHidden(t,a,b){bgDark();browserWin(540,820,860,800,(w,h)=>{ctx.font='600 30px monospace';ctx.textAlign='left';
    for(let i=0;i<12;i++){const y=-h/2+120+i*52-((t*40)%52);ctx.fillStyle=i%3===0?'#7C3AED':i%3===1?'#0EA5E9':'#64748B';ctx.globalAlpha=.85;ctx.fillText(['check(browser)','screen.size','plugins.list','timing.events','cookie.read()','window.focus','touch.events','canvas.test','fonts.list','lang + tz','frames.count','send(signals)'][i],-w/2+60,y);}ctx.globalAlpha=1;
    const sx=Math.sin(t*1.8)*200;ctx.strokeStyle=K.eye;ctx.lineWidth=12;ctx.beginPath();ctx.arc(sx+120,40,90,0,7);ctx.stroke();ctx.beginPath();ctx.moveTo(sx+185,105);ctx.lineTo(sx+260,180);ctx.stroke();});
  inAt(t,A.browser-.2,p=>scaled(300,1310,p,()=>label(0,0,'YOUR BROWSER',{size:46,col:K.blue,fg:'#fff'})));
  inAt(t,A.behaves-.2,p=>scaled(780,1310,p,()=>label(0,0,'HOW IT BEHAVES',{size:46,col:K.eye,fg:'#fff'})));
  headline(t,'HIDDEN CHECKS',a+.05,{y:300,col:K.eye,fg:'#fff',size:116});}
function sRisk(t,a,b){bgStudio('#EDE9FE','#C4B5FD');
  const pts=[[150,1100],[250,960],[330,1010],[430,860],[520,900],[600,760],[650,710]];const pp=clamp(prog(t,A.before-.2,1.6));
  ctx.save();ctx.strokeStyle='#7C3AED';ctx.lineWidth=8;ctx.setLineDash([16,12]);ctx.beginPath();const n=Math.max(1,Math.floor(pp*(pts.length-1))+1);pts.slice(0,n).forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();ctx.restore();
  const last=pts[Math.min(n,pts.length)-1];cursor(last[0],last[1],60);
  scaled(810,700,1,()=>checkbox(0,0,110,{checked:t>A.after?1:0,spin:t>A.during&&t<A.after,t}));
  [['BEFORE',A.before,200],['DURING',A.during,540],['AFTER',A.after,880]].forEach(([s,ta,x])=>inAt(t,ta-.1,p=>scaled(x,1260,p,()=>label(0,0,s,{size:50,col:'#5B21B6',fg:'#fff'}))));
  note(540,1350,'Google: "considers a user\'s entire engagement... before, during, and after"',{size:24});
  headline(t,'RISK ANALYSIS',a+.05,{y:300,col:'#5B21B6',fg:'#fff',size:112});}
function sCookie(t,a,b){bgDark();inAt(t,a+.05,p=>scaled(540,720,p,()=>{cookieIcon(0,0,190);ctx.fillStyle='#fff';ctx.font='800 40px Anton';ctx.textAlign='center';ctx.fillText('GOOGLE COOKIE',0,250);}));
  const v=clamp(prog(t,A.knows-.3,1.2));inAt(t,A.knows-.4,p=>{meter(540,1120,760,lerp(.2,.85,v),K.ok);ctx.fillStyle='#fff';ctx.font='700 34px Mont';ctx.textAlign='center';ctx.fillText('LOOKS HUMAN',540,1210);});
  inAt(t,A.human4-.1,p=>scaled(540,1320,p,()=>label(0,0,'KNOWN BROWSER = MORE HUMAN',{size:44,col:K.ok,fg:C.navy})));
  headline(t,'YOUR COOKIE COUNTS',a+.05,{y:300,col:K.cookie,fg:'#fff',size:100});}
function sHigh(t,a,b){bgStudio('#DCFCE7','#86EFAC');inAt(t,a+.05,p=>{meter(540,560,760,.9*clamp(p),K.ok);});
  scaled(540,860,1,()=>checkbox(0,0,170,{checked:clamp(prog(t,A.green-.2,.4)),spin:t<A.green-.2,t}));
  inAt(t,A.green,p=>scaled(540,1200,p,()=>bigText(0,0,"YOU'RE IN",140,K.ok,{stroke:'#fff'})));
  headline(t,'HIGH SCORE',a+.05,{y:300,col:'#166534',fg:'#fff',size:116});}
function sLow(t,a,b){bgDark();inAt(t,a+.05,p=>meter(540,500,760,.18*clamp(p)+.02,K.bad));
  const g=[0,1,2,1,0,2,0,1,2],sel=[1,3,7];
  inAt(t,A.puzzle-.2,p=>scaled(540,900,p,()=>{ctx.fillStyle='#fff';rr(-330,-330,660,660,20);ctx.fill();
    for(let i=0;i<9;i++){const x=-210+(i%3)*210,y=-210+Math.floor(i/3)*210;ctx.fillStyle='#E0F2FE';rr(x-95,y-95,190,190,10);ctx.fill();
      (g[i]===1?busIcon:g[i]===2?tLight:tree)(x,y,150);
      const on=(g[i]===1&&t>A.bus+.1+sel.indexOf(i)*.2)||(g[i]===2&&t>A.traffic+.1);if(on){ctx.strokeStyle=K.blue;ctx.lineWidth=10;rr(x-95,y-95,190,190,10);ctx.stroke();tick(x+60,y-60,40,1,K.blue);}}}));
  inAt(t,A.bus-.1,p=>scaled(540,1330,p,()=>label(0,0,t<A.traffic?'CLICK EVERY BUS':'EVERY TRAFFIC LIGHT',{size:52,col:C.gold,fg:C.navy})));
  headline(t,'LOW SCORE = PUZZLE',a+.05,{y:300,col:K.bad,fg:'#fff',size:100});}
function sTwist(t,a,b){studio(t,{zoom:1.05,dim:.15});photoHost(t,{x:790,y:780,sc:1.0,enter:a,poses:[[a,'point'],[A.nine-.3,'shrug']],exprs:[[a,'suspicious'],[A.nine,'surprised']]});
  inAt(t,A.new-.3,p=>scaled(230,620,p,()=>{cookieIcon(0,0,110);ctx.fillStyle='#fff';ctx.font='800 34px Anton';ctx.textAlign='center';ctx.fillText('NEW COOKIE',0,160);}));
  inAt(t,A.nine-.3,p=>scaled(230,990,p,()=>{ctx.fillStyle='#fff';rr(-170,-140,340,280,20);ctx.fill();ctx.fillStyle=K.bad;rr(-170,-140,340,70,20);ctx.fill();ctx.fillRect(-170,-90,340,20);
    ctx.fillStyle=C.navy;ctx.font='800 130px Anton';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('9',0,35);ctx.fillStyle='#fff';ctx.font='700 32px Mont';ctx.fillText('DAYS',0,-104);}));
  inAt(t,A.zero-.1,p=>label(240,1200,'ZERO BROWSING',{size:44,col:C.gold,fg:C.navy,a:clamp(p)}));
  note(240,1290,'Columbia Univ. study, 2016',{size:26,col:'rgba(255,255,255,.95)'});
  headline(t,'THE TWIST',a+.05,{y:280,col:C.red,fg:'#fff',size:110});}
function sSilent(t,a,b){bgDark();browserWin(540,800,820,700,(w,h)=>{ctx.fillStyle='#CBD5E1';for(let i=0;i<5;i++){rr(-w/2+60,-h/2+130+i*70,w-120-(i%2)*160,30,15);ctx.fill();}
    ctx.fillStyle=K.blue;rr(-160,h/2-150,320,80,40);ctx.fill();ctx.fillStyle='#fff';ctx.font='700 36px Mont';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('Log in',0,h/2-110);
    if(t<A.skip)checkbox(0,30,70);});
  inAt(t,A.skip,p=>cross(540,830,70,clamp(p)));
  inAt(t,A.silently-.4,p=>scaled(830,470,p,()=>{ctx.fillStyle=K.ok;ctx.beginPath();ctx.arc(0,0,95,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.font='800 70px Anton';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('0.9',0,4);}));
  inAt(t,A.silently-.2,p=>scaled(540,1270,p,()=>label(0,0,'NO BOX. JUST A SCORE.',{size:54,col:K.ok,fg:C.navy})));
  note(540,1350,'reCAPTCHA v3: score from 0.0 (bot) to 1.0 (human), no user action',{size:24,col:'rgba(255,255,255,.75)'});
  headline(t,'SILENT SCORING',a+.05,{y:300,col:K.blue,fg:'#fff',size:112});}
function sPayoff(t,a,b){studio(t,{zoom:lerp(1.03,1.1,eIO(prog(t,a,b-a)))});photoHost(t,{x:760,y:760,sc:1.05,enter:a,poses:[[a,'explain'],[A.you-.3,'point']],exprs:[[a,'happy'],[A.opened,'smirk']]});
  inAt(t,a+.2,p=>scaled(290,780,p,()=>{checkbox(0,0,90,{checked:1});eye(0,-190,70,t);}));
  headline(t,t<A.you-.2?'NOT THE BOX...':'YOU ARE THE TEST',a+.05,{y:270,col:C.gold,fg:C.navy,size:100});dust(t,'rgba(255,220,140,.7)',40);}
