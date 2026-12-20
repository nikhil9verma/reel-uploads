// ---------- reel 56: LED stumps (Zing bails: battery + microchip, both spigots, 1/1000 s, radio to stumps; twist: flash != out, Law 29, WPL 2025 rule change) ----------
const K={stump:'#F1F5F9',lit:'#FF2D2D',grass:'#3F8F3A',pitch:'#D6C08A'};
const aw=(w,li,last=0)=>{let r=null;for(const x of WORDS)if(x[3]===li&&norm(x[0])===norm(w)){r=x[1];if(!last)return r;}if(r!==null)return r;console.error('anchor missing',w,li);return LS(li);};
function bail(x,y,s,lit=0,rot=0){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);if(lit>0){ctx.shadowColor=K.lit;ctx.shadowBlur=60*lit;}
  ctx.fillStyle=lit>0?`rgb(255,${Math.round(lerp(241,45,lit))},${Math.round(lerp(245,45,lit))})`:K.stump;rr(-70,-14,140,28,12);ctx.fill();ctx.shadowBlur=0;
  ctx.fillStyle='#94A3B8';rr(-62,12,18,16,4);ctx.fill();rr(44,12,18,16,4);ctx.fill();ctx.restore();}
function stumps(x,y,s,lit=0,b1=null,b2=null){ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  for(let i=-1;i<=1;i++){if(lit>0){ctx.shadowColor=K.lit;ctx.shadowBlur=50*lit;}ctx.fillStyle=lit>0?`rgb(255,${Math.round(lerp(241,70,lit))},${Math.round(lerp(245,70,lit))})`:K.stump;rr(i*70-16,0,32,520,14);ctx.fill();
    ctx.shadowBlur=0;if(lit>0){ctx.fillStyle='rgba(255,255,255,.7)';for(let k=0;k<6;k++){ctx.beginPath();ctx.arc(i*70,60+k*80,6,0,7);ctx.fill();}}}
  const B1=b1||{x:-35,y:-16,r:0},B2=b2||{x:35,y:-16,r:0};bail(B1.x,B1.y,.5,lit,B1.r);bail(B2.x,B2.y,.5,lit,B2.r);ctx.restore();}
function ball(x,y,r,t){ctx.save();ctx.translate(x,y);ctx.rotate(t*8);ctx.fillStyle='#F8FAFC';ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fill();ctx.strokeStyle='#DC2626';ctx.lineWidth=r*.12;ctx.beginPath();ctx.arc(0,0,r*.8,-.6,.6);ctx.stroke();ctx.beginPath();ctx.arc(0,0,r*.8,Math.PI-.6,Math.PI+.6);ctx.stroke();ctx.restore();}
function radio(x,y,t,col=C.gold){ctx.save();ctx.strokeStyle=col;ctx.lineWidth=8;for(let k=0;k<3;k++){const ph=(t*1.5+k/3)%1;ctx.globalAlpha=1-ph;ctx.beginPath();ctx.arc(x,y,30+ph*160,-2.4,-.7);ctx.stroke();}ctx.restore();}
function pitchBg(){const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0B1A2E');g.addColorStop(.45,'#13304F');g.addColorStop(.46,K.grass);g.addColorStop(1,'#2E6B2A');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);ctx.fillStyle=K.pitch;ctx.beginPath();ctx.moveTo(380,870);ctx.lineTo(700,870);ctx.lineTo(900,H);ctx.lineTo(180,H);ctx.fill();
  for(let i=0;i<4;i++){ctx.fillStyle='rgba(255,255,255,.08)';ctx.beginPath();ctx.arc(150+i*260,140,90,0,7);ctx.fill();}}
function buildScenes(){A={};
  A.lit0=aw('lit',0);A.cele0=aw('celebrated.',0);A.not0=aw('not',0);
  A.inside1=aw('inside',1);A.flash1=aw('flashing',1);
  A.set2=aw('set',2);A.lakh2=aw('lakh',2);
  A.bat3=aw('battery',3);A.chip3=aw('microchip',3);A.both3=aw('both',3);A.groove3=aw('grooves.',3);
  A.lose4=aw('lose',4);A.red4=aw('red',4);A.thou4=aw('thousandth',4);
  A.radio5=aw('radio',5);A.stumps5=aw('stumps',5);
  A.aus6=aw('australian',6);A.toy6=aw('toy.',6);
  A.twist=aw('twist.',7);A.flash7=aw('flash,',7);A.back7=aw('back',7);
  A.law8=aw('law',8);A.comp8=aw('completely',8);A.enough8=aw('enough.',8);
  A.year9=aw('twenty',9);A.rule9=aw('rule',9);A.wpl9=aw('w',9);
  A.next10=aw('next',10);A.cele10=aw('celebrate',10);A.watch10=aw('watch',10);
  buildFromLines([sHook,sInside,sCost,sChip,sFlash,sRadio,sToy,sTwist,sLaw,sWPL,sPayoff],[1,0,0,0,0,0,0,1,0,0,1]);}
function sHook(t,a,b){bgDark();const lit=t>A.lit0-.1?(.6+.4*Math.sin(t*14)):0;
  const bx=lerp(-60,230,clamp(prog(t,A.lit0-.6,.5)));if(t<A.lit0)ball(bx,1060,34,t);stumps(260,820,.95,lit);
  photoHost(t,{x:790,y:800,sc:.8,poses:[[0,'point'],[A.not0-.2,'shrug']],exprs:[[0,'excited'],[A.not0,'surprised']]});
  inAt(t,A.cele0-.1,p=>scaled(260,620,p,()=>label(0,0,'OUT?!',{size:70,col:K.lit,fg:'#fff'})));
  inAt(t,A.not0-.1,p=>scaled(270,1360,p,()=>label(0,0,'NOT OUT',{size:72,col:'#fff',fg:C.navy})));
  headline(t,'LIT UP, STILL NOT OUT',.05,{y:280,size:84,col:C.red,fg:'#fff'});}
function sInside(t,a,b){pitchBg();stumps(540,700,1.25,.5+.5*Math.sin(t*10));
  inAt(t,A.flash1-.3,p=>scaled(860,600,p,()=>bigText(0,0,'?',180,C.gold,{stroke:C.navy})));
  headline(t,"WHAT'S INSIDE?",a+.05,{y:300,col:C.gold,fg:C.navy,size:116});}
function sCost(t,a,b){bgStudio('#FEF3C7','#FDE68A');stumps(280,700,.9,0);
  const p=clamp(prog(t,A.lakh2-.6,1));for(let i=0;i<Math.round(p*9);i++){ctx.fillStyle='#16A34A';rr(560,1220-i*46,330,40,8);ctx.fill();ctx.fillStyle='#BBF7D0';ctx.font='30px Anton';ctx.textAlign='center';ctx.fillText('₹',725,1251-i*46);}
  inAt(t,A.lakh2-.1,p=>scaled(725,700,p,()=>bigText(0,0,'₹30 LAKH',100,C.red,{stroke:'#fff'})));
  inAt(t,A.set2-.1,p=>scaled(280,1330,p,()=>label(0,0,'ONE FULL SET',{size:44,col:C.navy,fg:'#fff'})));
  note(540,1400,'Inventor quoted ~$40,000 a set (Rediff 2014, The Federal 2022)',{size:26});
  headline(t,'PRICEY STUMPS',a+.05,{y:300,col:C.navy,fg:'#fff',size:116});}
function sChip(t,a,b){bgDark();ctx.save();ctx.translate(540,860);ctx.fillStyle='rgba(241,245,249,.15)';rr(-430,-130,860,260,90);ctx.fill();ctx.strokeStyle='#F1F5F9';ctx.lineWidth=8;rr(-430,-130,860,260,90);ctx.stroke();ctx.restore();
  inAt(t,A.bat3-.1,p=>scaled(330,860,p,()=>{ctx.fillStyle='#FACC15';rr(-110,-55,220,110,16);ctx.fill();ctx.fillStyle='#0F172A';ctx.font='50px Anton';ctx.textAlign='center';ctx.fillText('+ −',0,18);}));
  inAt(t,A.chip3-.1,p=>chip(700,860,110*p,'#22D3EE',.6));
  inAt(t,A.bat3,p=>scaled(330,1060,p,()=>label(0,0,'BATTERY',{size:40,col:'#FACC15',fg:C.navy})));
  inAt(t,A.chip3,p=>scaled(700,1060,p,()=>label(0,0,'MICROCHIP',{size:40,col:'#22D3EE',fg:C.navy})));
  inAt(t,A.both3-.1,p=>{ctx.save();ctx.globalAlpha=p;ctx.fillStyle='#94A3B8';rr(150,990-200,70,60,8);ctx.fill();rr(860,990-200,70,60,8);ctx.fill();ctx.restore();
    scaled(540,1260,p,()=>label(0,0,'SENSING BOTH ENDS',{size:44,col:'#fff',fg:C.navy}));});
  headline(t,'INSIDE A BAIL',a+.05,{y:300,col:'#22D3EE',fg:C.navy,size:116});}
function sFlash(t,a,b){bgDark();const p=clamp(prog(t,A.lose4-.2,.8));const lit=t>A.red4-.1?1:0;
  stumps(540,820,1.1,0,{x:-35,y:-16-p*90,r:-p*.5},{x:35,y:-16-p*60,r:p*.3});
  if(lit){ctx.save();ctx.globalAlpha=.25+.2*Math.sin(t*20);ctx.fillStyle=K.lit;ctx.fillRect(0,0,W,H);ctx.restore();}
  inAt(t,A.lose4-.1,p=>scaled(540,560,p,()=>label(0,0,'BOTH ENDS OFF',{size:50,col:'#fff',fg:C.navy})));
  inAt(t,A.thou4-.3,p=>{stopwatch(200,1220,70*p,p);scaled(640,1220,p,()=>label(0,0,'1/1000 SECOND',{size:56,col:K.lit,fg:'#fff'}));});
  headline(t,'FLASH!',a+.05,{y:300,col:K.lit,fg:'#fff',size:130});}
function sRadio(t,a,b){pitchBg();const lit=t>A.stumps5-.1;stumps(540,760,1.1,lit?1:0,{x:-35,y:-16,r:0},{x:35,y:-16,r:0});
  inAt(t,A.radio5-.1,p=>{radio(540,720,t);scaled(540,560,p,()=>label(0,0,'RADIO SIGNAL',{size:52,col:C.gold,fg:C.navy}));});
  inAt(t,A.stumps5-.1,p=>scaled(540,1360,p,()=>label(0,0,'STUMPS LIGHT UP',{size:52,col:K.lit,fg:'#fff'})));
  headline(t,'BAIL → STUMPS',a+.05,{y:300,col:C.navy,fg:'#fff',size:116});}
function sToy(t,a,b){bgStudio('#FCE7F3','#FBCFE8');ctx.fillStyle='#7C3AED';rr(120,1080,520,140,40);ctx.fill();ctx.fillStyle='#A78BFA';rr(120,1040,520,60,30);ctx.fill();
  inAt(t,a,p=>{ctx.save();ctx.translate(380,860);ctx.scale(p,p);ctx.rotate(t);for(let k=0;k<5;k++){const on=Math.floor(t*6+k)%2;ctx.fillStyle=on?['#F43F5E','#FACC15','#22C55E','#3B82F6','#F97316'][k]:'#E5E7EB';ctx.shadowColor=ctx.fillStyle;ctx.shadowBlur=on?40:0;ctx.beginPath();ctx.arc(Math.cos(k*1.256)*120,Math.sin(k*1.256)*120,42,0,7);ctx.fill();}ctx.restore();});
  inAt(t,A.aus6-.1,p=>scaled(780,620,p,()=>label(0,0,'BRONTE ECKERMANN',{size:40,col:C.navy,fg:'#fff'})));
  inAt(t,A.aus6+.2,p=>scaled(780,700,p,()=>label(0,0,'AUSTRALIA',{size:36,col:C.gold,fg:C.navy})));
  inAt(t,A.toy6-.1,p=>scaled(780,1320,p,()=>label(0,0,"DAUGHTER'S TOY",{size:44,col:'#DB2777',fg:'#fff'})));
  headline(t,'THE SPARK',a+.05,{y:300,col:'#DB2777',fg:'#fff',size:120});}
function sTwist(t,a,b){studio(t,{zoom:1.05,dim:.15});photoHost(t,{x:820,y:780,sc:1.0,enter:a,poses:[[a,'point'],[A.back7-.3,'shrug']],exprs:[[a,'suspicious'],[A.back7,'surprised']]});
  const up=clamp(prog(t,A.flash7-.2,.3))*(1-clamp(prog(t,A.back7-.1,.4)));const lit=up>0.05?1:0;
  stumps(300,780,.9,lit,{x:-35,y:-16-up*40,r:0},{x:35,y:-16,r:0});
  inAt(t,A.back7,p=>scaled(300,1340,p,()=>label(0,0,'BACK IN THE GROOVE',{size:42,col:'#fff',fg:C.navy})));
  headline(t,'THE TWIST',a+.05,{y:280,col:C.red,fg:'#fff',size:110});}
function sLaw(t,a,b){bgStudio('#F1F5F9','#CBD5E1');ctx.save();ctx.translate(540,880);ctx.rotate(-.03);ctx.fillStyle='#7F1D1D';rr(-330,-330,660,660,24);ctx.fill();ctx.fillStyle='#FEF3C7';rr(-300,-300,600,600,16);ctx.fill();
  ctx.fillStyle=C.navy;ctx.font='54px Anton';ctx.textAlign='center';ctx.fillText('LAW 29',0,-200);ctx.font='38px Montserrat';ctx.fillText('Wicket broken =',0,-90);ctx.fillText('a bail COMPLETELY',0,-30);ctx.fillText('removed',0,30);ctx.restore();
  inAt(t,A.comp8-.1,p=>{ctx.strokeStyle=C.red;ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(400,880);ctx.lineTo(lerp(400,760,p),880);ctx.stroke();});
  inAt(t,A.enough8-.3,p=>scaled(540,1080,p,()=>label(0,0,'FLASH IS NOT OUT',{size:72,col:C.red,fg:'#fff'})));
  headline(t,'THE RULE',a+.05,{y:300,col:C.navy,fg:'#fff',size:120});}
function sWPL(t,a,b){bgDark();
  inAt(t,A.year9-.1,p=>scaled(540,600,p,()=>bigText(0,0,'FEB 2025',110,C.gold,{stroke:C.navy})));
  inAt(t,A.rule9-.2,p=>scaled(540,930,p,()=>{ctx.fillStyle='#fff';rr(-380,-150,760,300,20);ctx.fill();ctx.fillStyle=C.navy;ctx.font='46px Anton';ctx.textAlign='center';ctx.fillText('NEW RULE MID-SEASON:',0,-60);ctx.fillStyle=C.red;ctx.fillText('BAIL MUST BE',0,10);ctx.fillText('FULLY OFF',0,75);}));
  inAt(t,A.wpl9-.1,p=>scaled(540,1250,p,()=>label(0,0,"WOMEN'S PREMIER LEAGUE",{size:44,col:'#A78BFA',fg:C.navy})));
  note(540,1360,'Bails lit up before both ends left the grooves (ESPNcricinfo)',{size:26,col:'rgba(255,255,255,.75)'});
  headline(t,'IN INDIA TOO',a+.05,{y:300,col:'#A78BFA',fg:C.navy,size:116});}
function sPayoff(t,a,b){bgDark();stumps(270,780,.85,t>A.next10?(.6+.4*Math.sin(t*12)):0);
  photoHost(t,{x:800,y:800,sc:1.0,enter:a,poses:[[a,'explain'],[A.watch10-.3,'point']],exprs:[[a,'happy'],[A.watch10,'smirk']]});
  inAt(t,A.cele10-.1,p=>scaled(270,620,p,()=>label(0,0,"DON'T CELEBRATE YET",{size:38,col:'#fff',fg:C.navy})));
  inAt(t,A.watch10-.1,p=>scaled(290,1330,p,()=>label(0,0,'WATCH THE BAIL',{size:52,col:C.gold,fg:C.navy})));
  headline(t,"LIT ISN'T OUT",a+.05,{y:280,col:C.red,fg:'#fff',size:106});}
