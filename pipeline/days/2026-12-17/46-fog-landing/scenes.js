// ---------- reel 46: how planes land in Delhi fog (ILS beams, CAT IIIB 50 m, the pilot twist) ----------
const K={fog:'#CBD5E1',fogD:'#94A3B8',run:'#334155',lamp:'#FDE68A',loc:'#3B82F6',gs:'#F59E0B',ok:'#22C55E',bad:'#EF4444',sky:'#E2E8F0',plane:'#F8FAFC'};
const aw=(w,li,last=0)=>{let r=null;for(const x of WORDS)if(x[3]===li&&norm(x[0])===norm(w)){r=x[1];if(!last)return r;}if(r!==null)return r;console.error('anchor missing',w,li);return LS(li);};
function plane(x,y,s,rot=0,col=K.plane){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.fillStyle=col;ctx.strokeStyle='#1E293B';ctx.lineWidth=s*.03;
  ctx.beginPath();ctx.ellipse(0,0,s*.5,s*.09,0,0,7);ctx.fill();ctx.stroke();
  ctx.beginPath();ctx.moveTo(-s*.05,0);ctx.lineTo(-s*.22,s*.42);ctx.lineTo(-s*.08,s*.42);ctx.lineTo(s*.14,0);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.beginPath();ctx.moveTo(-s*.38,0);ctx.lineTo(-s*.5,-s*.24);ctx.lineTo(-s*.42,-s*.24);ctx.lineTo(-s*.28,0);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle='#1E293B';for(let i=0;i<6;i++){ctx.beginPath();ctx.arc(-s*.2+i*s*.09,-s*.02,s*.018,0,7);ctx.fill();}ctx.beginPath();ctx.ellipse(s*.43,-s*.02,s*.05,s*.03,0,0,7);ctx.fill();ctx.restore();}
function fogLayer(t,a=.75){for(let i=0;i<7;i++){const x=((t*30*(1+i%3)+i*260)%1500)-200,y=520+i*140;const g=ctx.createRadialGradient(x,y,10,x,y,420);g.addColorStop(0,`rgba(241,245,249,${a})`);g.addColorStop(1,'rgba(241,245,249,0)');ctx.fillStyle=g;ctx.fillRect(x-420,y-420,840,840);}}
function runwayTop(cx,y0,y1,w){ctx.fillStyle=K.run;ctx.beginPath();ctx.moveTo(cx-w*.25,y0);ctx.lineTo(cx+w*.25,y0);ctx.lineTo(cx+w*.5,y1);ctx.lineTo(cx-w*.5,y1);ctx.closePath();ctx.fill();
  ctx.strokeStyle='#fff';ctx.lineWidth=6;ctx.setLineDash([30,30]);ctx.beginPath();ctx.moveTo(cx,y0+20);ctx.lineTo(cx,y1-20);ctx.stroke();ctx.setLineDash([]);}
function board(x,y,w,rows,t){ctx.save();ctx.fillStyle='#0B1220';rr(x-w/2,y,w,90+rows.length*90,20);ctx.fill();ctx.fillStyle=C.gold;ctx.font='40px Anton';ctx.textAlign='left';ctx.fillText('DEPARTURES',x-w/2+30,y+60);
  rows.forEach((r,i)=>{if(t<r[2])return;ctx.font='44px Anton';ctx.fillStyle='#E2E8F0';ctx.fillText(r[0],x-w/2+30,y+140+i*90);ctx.fillStyle=r[3]||C.gold;ctx.textAlign='right';ctx.fillText(r[1],x+w/2-30,y+140+i*90);ctx.textAlign='left';});ctx.restore();}
function capBadge(x,y,s,txt,col){ctx.save();ctx.translate(x,y);ctx.fillStyle='#1E293B';ctx.beginPath();ctx.arc(0,0,s*.5,Math.PI,0);ctx.fill();rr(-s*.62,-s*.04,s*1.24,s*.14,s*.05);ctx.fill();
  ctx.fillStyle=C.gold;ctx.beginPath();ctx.arc(0,-s*.25,s*.1,0,7);ctx.fill();ctx.fillStyle='#F1C27D';ctx.beginPath();ctx.arc(0,s*.42,s*.34,0,7);ctx.fill();
  label(0,s*.98,txt,{size:s*.2,col,fg:'#fff'});ctx.restore();}
function buildScenes(){A={};
  A.fog0=aw('fog',0);A.fifty0=aw('fifty',0);A.lands0=aw('lands',0);A.cancelled0=aw('cancelled',0);
  A.runway1=aw('runway',1);A.radio1=aw('radio',1);
  A.ils=aw('called',2);A.beam2=aw('beam',2);A.centre2=aw('centre',2);
  A.second3=aw('second',3);A.high3=aw('high',3);A.low3=aw('low',3);
  A.cat4=aw('cat',4);A.fifty4=aw('fifty',4);
  A.auto5=aw('autopilot',5);A.runway5=aw('runway',5);
  A.twist=aw('twist',6);A.runway6=aw('runway',6);A.plane6=aw('plane',6);A.pilots6=aw('pilots',6);
  A.trained7=aw('trained',7);A.wait7=aw('wait',7);A.divert7=aw('divert',7);A.cancel7=aw('cancel',7);
  A.roster8=aw('roster',8);A.foggy8=aw('foggy',8);
  A.ready9=aw('ready',9);A.flying9=aw('flying',9);
  buildFromLines([sHook,sBlind,sLoc,sGlide,sCat,sAuto,sTwist,sBoard,sRoster,sPayoff],[1,0,0,0,0,0,1,0,0,1]);}
function sHook(t,a,b){bgStudio('#E2E8F0','#94A3B8');
  const p=clamp(prog(t,A.lands0-.6,1.4));plane(lerp(80,380,p),lerp(700,1000,p),300,lerp(.35,.05,p));if(t>A.lands0+.6)tick(250,1180,110,clamp(prog(t,A.lands0+.6,.3)));
  fogLayer(t,.8);
  photoHost(t,{x:850,y:780,sc:.78,poses:[[0,'point'],[A.cancelled0-.3,'shrug']],exprs:[[0,'serious'],[A.cancelled0,'surprised']]});
  inAt(t,A.fifty0-.1,p=>scaled(270,600,p,()=>label(0,0,'VISIBILITY: 50 m',{size:46,col:C.navy,fg:'#fff'})));
  inAt(t,A.cancelled0-.1,p=>scaled(540,1360,p,()=>bigText(0,0,'NEXT FLIGHT: CANCELLED',72,K.bad,{stroke:'#fff'})));
  headline(t,'DELHI FOG',.05,{y:280,size:120,col:C.navy});}
function sBlind(t,a,b){bgDark();ctx.fillStyle='#1E293B';rr(90,560,900,620,40);ctx.fill();ctx.fillStyle=K.fog;rr(130,600,820,420,30);ctx.fill();
  const r=clamp(prog(t,A.runway1-.4,1.2));ctx.save();ctx.beginPath();rr(130,600,820,420,30);ctx.clip();ctx.globalAlpha=r*.9;runwayTop(540,700,1020,700);ctx.globalAlpha=1;fogLayer(t,.6*(1-r*.5));ctx.restore();
  ctx.fillStyle='#0F172A';rr(130,1040,820,120,20);ctx.fill();ctx.fillStyle=K.ok;ctx.font='40px Anton';ctx.textAlign='center';ctx.fillText('ALT '+Math.max(30,Math.round(lerp(500,30,clamp(prog(t,a,b-a)))))+' ft',540,1115);
  if(t>A.radio1-.2)waves(540,560,40,t,'rgba(250,204,21,',4);
  inAt(t,A.runway1-.1,p=>scaled(540,1260,p,()=>label(0,0,'RUNWAY? ONLY AT THE END',{size:44,col:'#fff',fg:C.navy})));
  inAt(t,A.radio1-.1,p=>scaled(540,1380,p,()=>bigText(0,0,'GUIDED BY RADIO',84,C.gold,{stroke:C.navy})));
  headline(t,'FLYING BLIND',a+.05,{y:300,col:'#fff',fg:C.navy,size:116});}
function sLoc(t,a,b){bgStudio('#DBEAFE','#93C5FD');runwayTop(540,560,1380,560);
  ctx.fillStyle='#F59E0B';rr(500,520,80,40,8);ctx.fill();
  const pb=clamp(prog(t,A.beam2-.2,.6));ctx.save();ctx.globalAlpha=.35*pb;ctx.fillStyle='#3B82F6';ctx.beginPath();ctx.moveTo(540,540);ctx.lineTo(200,1420);ctx.lineTo(540,1420);ctx.closePath();ctx.fill();ctx.fillStyle='#EAB308';ctx.beginPath();ctx.moveTo(540,540);ctx.lineTo(880,1420);ctx.lineTo(540,1420);ctx.closePath();ctx.fill();ctx.restore();
  if(t>A.centre2-.1){ctx.strokeStyle=K.ok;ctx.lineWidth=14;ctx.beginPath();ctx.moveTo(540,560);ctx.lineTo(540,1420*clamp(prog(t,A.centre2-.1,.4))+560*(1-clamp(prog(t,A.centre2-.1,.4))));ctx.stroke();}
  plane(540+Math.sin(t*1.5)*60*(t<A.centre2?1:.15),1300,230,-Math.PI/2);
  inAt(t,A.ils-.1,p=>scaled(540,470,p,()=>label(0,0,'ILS = INSTRUMENT LANDING SYSTEM',{size:38,col:C.navy,fg:'#fff'})));
  inAt(t,A.beam2-.1,p=>scaled(250,900,p,()=>label(0,0,'RADIO BEAM',{size:40,col:K.loc,fg:'#fff'})));
  inAt(t,A.centre2-.1,p=>scaled(820,900,p,()=>label(0,0,'CENTRE LINE',{size:40,col:K.ok,fg:'#fff'})));
  headline(t,'BEAM 1: LEFT OR RIGHT?',a+.05,{y:300,col:K.loc,fg:'#fff',size:84});}
function sGlide(t,a,b){bgStudio('#FEF3C7','#FCD34D');ctx.fillStyle=K.run;ctx.fillRect(560,1240,480,40);ctx.fillStyle='#78716C';ctx.fillRect(0,1280,1080,140);
  ctx.save();ctx.globalAlpha=.4;ctx.fillStyle=K.gs;ctx.beginPath();ctx.moveTo(640,1240);ctx.lineTo(40,800);ctx.lineTo(40,920);ctx.closePath();ctx.fill();ctx.restore();
  ctx.strokeStyle=C.navy;ctx.lineWidth=8;ctx.setLineDash([24,18]);ctx.beginPath();ctx.moveTo(640,1240);ctx.lineTo(40,860);ctx.stroke();ctx.setLineDash([]);
  const off=t<A.high3?0:t<A.low3?-110:t<A.low3+.8?110:0;const px=lerp(160,420,clamp(prog(t,a,b-a)));const py=1240-(640-px)*(380/600)+off;
  plane(px,py,200,.56);
  if(off<0){ctx.fillStyle=K.bad;ctx.font='90px Anton';ctx.textAlign='center';ctx.fillText('↓',px,py+160);}if(off>0){ctx.fillStyle=K.bad;ctx.font='90px Anton';ctx.textAlign='center';ctx.fillText('↑',px,py-110);}
  inAt(t,A.second3-.1,p=>scaled(540,520,p,()=>label(0,0,'GLIDE SLOPE BEAM',{size:48,col:K.gs,fg:C.navy})));
  inAt(t,A.high3-.1,p=>scaled(820,700,p,()=>label(0,0,'TOO HIGH?',{size:44,col:K.bad,fg:'#fff'})));
  inAt(t,A.low3-.1,p=>scaled(820,820,p,()=>label(0,0,'TOO LOW?',{size:44,col:K.bad,fg:'#fff'})));
  headline(t,'BEAM 2: UP OR DOWN?',a+.05,{y:300,col:C.navy,fg:'#fff',size:90});}
function sCat(t,a,b){bgDark();const cats=[['CAT I','550 m',550],['CAT II','350 m',350],['CAT IIIA','200 m',200],['CAT IIIB','50 m',50]];
  cats.forEach((c,i)=>{const y=600+i*190;const p=clamp(prog(t,a+.2+i*.35,.5));const w=lerp(0,c[2]/550*620,p);const hl=i===3&&t>A.cat4;
    ctx.fillStyle=hl?C.gold:'#475569';rr(330,y,Math.max(w,4),110,16);ctx.fill();ctx.fillStyle=hl?C.gold:'#E2E8F0';ctx.font='48px Anton';ctx.textAlign='right';ctx.fillText(c[0],300,y+72);
    if(p>.5){ctx.textAlign='left';ctx.fillStyle='#fff';ctx.fillText(c[1],350+w,y+72);}});
  inAt(t,A.fifty4-.1,p=>scaled(540,1400,p,()=>bigText(0,0,'JUST 50 METRES',90,C.gold,{stroke:C.navy})));
  note(540,1450,'Runway visual range minimums (AAI); Delhi runs CAT IIIB',{size:26,col:'rgba(255,255,255,.75)'});
  headline(t,'HOW BLIND IS OK?',a+.05,{y:300,col:C.gold,fg:C.navy,size:110});}
function sAuto(t,a,b){bgStudio('#E2E8F0','#94A3B8');const p=eIO(clamp(prog(t,a+.2,b-a-.4)));
  ctx.fillStyle=K.run;ctx.fillRect(0,1180,1080,60);plane(lerp(140,620,p),lerp(760,1150,p),320,lerp(.3,0,p));fogLayer(t,.7);
  ctx.fillStyle='#0F172A';rr(300,540,480,130,20);ctx.fill();ctx.fillStyle=K.ok;ctx.font='64px Anton';ctx.textAlign='center';ctx.fillText(t>A.auto5?'AUTOLAND':'',540,630);
  if(p>.97)tick(880,1080,110,clamp(prog(t,a+.2+(b-a-.4),.3)));
  inAt(t,A.auto5-.1,p=>scaled(540,1340,p,()=>label(0,0,'AUTOPILOT FLIES IT DOWN',{size:46,col:C.navy,fg:'#fff'})));
  note(540,1420,'Some aircraft use a head-up display instead; varies by type',{size:26,col:'rgba(15,27,45,.8)'});
  headline(t,'HANDS OFF',a+.05,{y:300,col:C.navy,fg:'#fff',size:120});}
function sTwist(t,a,b){studio(t,{zoom:1.05,dim:.15});photoHost(t,{x:810,y:780,sc:1.0,enter:a,poses:[[a,'point'],[A.pilots6-.3,'explain']],exprs:[[a,'suspicious'],[A.pilots6,'surprised']]});
  [['RUNWAY',A.runway6],['PLANE',A.plane6],['PILOTS',A.pilots6]].forEach((r,i)=>{inAt(t,r[1]-.1,p=>scaled(280,760+i*170,p,()=>{label(0,0,r[0]+'  CERTIFIED',{size:44,col:i===2?C.red:'#fff',fg:i===2?'#fff':C.navy});}));});
  headline(t,'THE TWIST',a+.05,{y:280,col:C.red,fg:'#fff',size:110});}
function sBoard(t,a,b){bgDark();board(540,520,900,[['FLIGHT 101  CREW: NOT CAT III','',a+.1,'#fff'],['STATUS','WAIT',A.wait7-.1,C.gold],['STATUS','DIVERT',A.divert7-.1,C.orange],['STATUS','CANCEL',A.cancel7-.1,K.bad]],t);
  inAt(t,A.trained7-.1,p=>scaled(540,1060,p,()=>label(0,0,'SAME PLANE, UNTRAINED CREW',{size:44,col:K.bad,fg:'#fff'})));
  inAt(t,A.cancel7+.1,p=>scaled(540,1300,p,()=>bigText(0,0,'GROUNDED',100,K.bad,{stroke:'#fff'})));
  headline(t,'NO LICENCE, NO LANDING',a+.05,{y:300,col:C.gold,fg:C.navy,size:86});}
function sRoster(t,a,b){bgStudio('#FFF7ED','#FED7AA');ctx.fillStyle='#fff';rr(110,520,860,780,30);ctx.fill();ctx.fillStyle=C.navy;ctx.font='44px Anton';ctx.textAlign='center';ctx.fillText('WINTER ROSTER: 6 AM - 10 AM',540,600);
  for(let i=0;i<3;i++){const p=clamp(prog(t,A.roster8+i*.3,.4));if(p>0)scaled(250+i*290,860,p,()=>capBadge(0,0,200,'CAT III',K.ok));}
  ctx.fillStyle='rgba(148,163,184,.5)';for(let i=0;i<5;i++)ctx.fillRect(160,1110+i*36,760,18);
  inAt(t,A.foggy8-.1,p=>scaled(540,1380,p,()=>label(0,0,'TRAINED CREW FOR FOG HOURS',{size:46,col:C.navy,fg:'#fff'})));
  note(540,1450,'DGCA fog window and airline fog plans, Dec 2026',{size:26,col:'rgba(15,27,45,.8)'});
  headline(t,'FOG DUTY',a+.05,{y:300,col:C.orange,fg:'#fff',size:120});}
function sPayoff(t,a,b){studio(t,{zoom:lerp(1.03,1.1,eIO(prog(t,a,b-a)))});photoHost(t,{x:800,y:760,sc:1.05,enter:a,poses:[[a,'explain'],[A.flying9-.4,'point']],exprs:[[a,'happy'],[A.flying9,'smirk']]});
  plane(280,860,300,0);inAt(t,A.ready9-.1,p=>scaled(280,700,p,()=>label(0,0,'PLANE: READY',{size:44,col:K.ok,fg:'#fff'})));
  inAt(t,A.flying9-.1,p=>scaled(280,1100,p,()=>label(0,0,"WHO'S FLYING?",{size:56,col:C.gold,fg:C.navy})));
  headline(t,'IT’S THE PILOT',a+.05,{y:280,col:C.gold,fg:C.navy,size:110});dust(t,'rgba(255,255,255,.6)',30);}
