// ---------- reel 22: DRS never saw the ball hit the stumps ----------
const K={grass:'#2E7D32',pitch:'#D8C79A',ball:'#C62828',track:'rgba(56,189,248,.9)'};
function ball(x,y,r=22){ctx.save();ctx.fillStyle=K.ball;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=r*.12;ctx.beginPath();ctx.arc(x,y,r*.75,-.9,.9);ctx.stroke();ctx.restore();}
function stumps(x,y,s,{zone=0}={}){ctx.save();ctx.translate(x,y);if(zone){ctx.fillStyle='rgba(56,189,248,.18)';ctx.fillRect(-s*.62,-s*2.2,s*1.24,s*2.2);}
  ctx.fillStyle='#F5E6C8';for(let i=-1;i<=1;i++){rr(i*s*.46-s*.09,-s*2.1,s*.18,s*2.1,s*.05);ctx.fill();}
  ctx.fillStyle='#E0B66C';ctx.fillRect(-s*.62,-s*2.2,s*.6,s*.09);ctx.fillRect(s*.02,-s*2.2,s*.6,s*.09);ctx.restore();}
function cam(x,y,s,flash=0){ctx.save();ctx.translate(x,y);ctx.fillStyle='#1F2937';rr(-s,-s*.6,s*2,s*1.2,s*.2);ctx.fill();ctx.fillStyle=flash?`rgba(255,200,61,${flash})`:'#38BDF8';ctx.beginPath();ctx.arc(0,0,s*.4,0,7);ctx.fill();ctx.fillStyle='#1F2937';ctx.fillRect(-s*.3,-s*.95,s*.6,s*.35);ctx.restore();}
function sidePitch(){bgDark();ctx.fillStyle=K.grass;ctx.fillRect(0,1100,W,330);ctx.fillStyle=K.pitch;ctx.fillRect(60,1130,960,60);}
// side-view path: bowler hand (120,620) -> bounce (560,1150) -> pad (840,980) -> stumps (990,1010)
function pathPt(q){if(q<.55){const u=q/.55;return [lerp(120,560,u),lerp(620,1150,u*u)];}const u=(q-.55)/.45;return [lerp(560,840,u),lerp(1150,980,Math.sqrt(u))];}
function predPt(u){return [lerp(840,990,u),lerp(980,1010,u)];}
function buildScenes(){A={};
  A.out=at('out');A.never=at('never');A.pad=at('pad');A.guess=at('guess');A.smart=at('smart');A.six=at('six');A.forty=at('forty');
  A.dot=at('dot');A.combine=at('combine');A.three=at('3d');A.pitched=at('pitched');A.bounced=at('bounced');A.pad2=at('pad',1);
  A.maths=at('maths');A.gone=at('gone');A.twist=at('twist');A.mm=at('millimetres');A.call=at("umpire's");A.half=at('half');A.stays=at('stays');
  A.review=at('review');A.pred=at('prediction');
  buildFromLines([sHook,sPad,sCams,sTri,sPath,sPredict,sTwist,sCall,sPayoff],[1,0,0,0,0,0,1,0,1]);}
function sHook(t,a,b){studio(t,{zoom:lerp(1.12,1.03,eIO(prog(t,a,b-a)))});photoHost(t,{x:770,y:760,sc:1.05,poses:[[0,'point'],[A.never-.3,'shrug']],exprs:[[0,'surprised'],[A.never,'suspicious']]});
  inAt(t,A.out-.2,p=>scaled(290,960,p,()=>{ctx.fillStyle=C.red;rr(-200,-110,400,220,26);ctx.fill();ctx.font='150px Anton';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('OUT',0,8);}));
  inAt(t,A.never,p=>scaled(290,1250,p,()=>{ctx.font='64px Anton';ctx.fillStyle=C.gold;ctx.textAlign='center';ctx.fillText('NEVER SEEN',0,0);}));
  headline(t,t<A.never-.2?'DRS SAYS OUT':'BUT IT NEVER\nSAW IT',t<A.never-.2?.05:A.never-.2,{y:270,size:96,col:t<A.never-.2?C.red:C.navy});dust(t);}
function sPad(t,a,b){sidePitch();stumps(990,1130,60);ctx.fillStyle='#F8FAFC';rr(810,880,70,250,20);ctx.fill();
  const q=clamp(prog(t,a,1.4));const n=Math.floor(q*30);ctx.fillStyle=K.track;for(let i=0;i<n;i++){const p=pathPt(i/30);ctx.beginPath();ctx.arc(p[0],p[1],7,0,7);ctx.fill();}
  const p=pathPt(q);ball(p[0],p[1]);
  if(t>A.guess-.3){ctx.setLineDash([16,16]);ctx.strokeStyle='rgba(255,200,61,.9)';ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(840,980);ctx.lineTo(990,1010);ctx.stroke();ctx.setLineDash([]);inAt(t,A.guess-.3,pp=>bigText(930,820,'?',150,C.gold,{stroke:'#0B0D1E',a:clamp(pp)}));}
  inAt(t,A.smart,pp=>label(540,1340,'A VERY SMART GUESS',{size:58,col:C.gold,fg:C.navy,a:clamp(pp)}));
  headline(t,'AFTER THE PAD =\nA GUESS',a+.05,{y:290,col:C.red,fg:'#fff',size:92});}
function sCams(t,a,b){bgStudio('#DCFCE7','#86EFAC');ctx.fillStyle='#43A047';ctx.beginPath();ctx.ellipse(540,940,400,300,0,0,7);ctx.fill();ctx.fillStyle=K.pitch;ctx.fillRect(510,820,60,240);
  for(let i=0;i<6;i++){const ang=-Math.PI/2+i*Math.PI/3;const st=a+.1+i*.18;inAt(t,st,p=>scaled(540+Math.cos(ang)*480,940+Math.sin(ang)*360,p,()=>cam(0,0,44,((t*3+i*.3)%1)<.25?1:0)));}
  inAt(t,A.forty-.5,p=>scaled(540,1360,p,()=>label(0,0,'340 FRAMES / SECOND',{size:64,col:C.navy})));
  headline(t,'6 HIGH SPEED\nCAMERAS',a+.05,{y:290,col:'#15803D',size:96});}
function sTri(t,a,b){bgDark();const views=[[300,700],[780,700]];views.forEach((v,i)=>inAt(t,a+.1+i*.3,p=>scaled(v[0],v[1],p,()=>{ctx.fillStyle='#1E293B';rr(-180,-130,360,260,20);ctx.fill();ctx.strokeStyle='#38BDF8';ctx.lineWidth=5;rr(-180,-130,360,260,20);ctx.stroke();ball(i?-40:50,i?20:-30,16);ctx.font='34px Anton';ctx.fillStyle='#94A3B8';ctx.textAlign='center';ctx.fillText('CAM '+(i+1),0,110);})));
  if(t>A.combine-.2){const q=clamp(prog(t,A.combine-.2,.8));ctx.strokeStyle='rgba(255,200,61,.9)';ctx.lineWidth=6;[[350,700],[740,720]].forEach(s=>{ctx.beginPath();ctx.moveTo(s[0],s[1]);ctx.lineTo(lerp(s[0],540,q),lerp(s[1],1130,q));ctx.stroke();});if(q>=1){ball(540,1130,30);}}
  inAt(t,A.three-.3,p=>label(540,1290,'EXACT 3D POSITION',{size:60,col:C.gold,fg:C.navy,a:clamp(p)}));
  headline(t,'DOT + DOT = 3D',a+.05,{y:300,col:'#0369A1',fg:'#fff',size:104});}
function sPath(t,a,b){sidePitch();stumps(990,1130,60);ctx.fillStyle='#F8FAFC';rr(810,880,70,250,20);ctx.fill();
  const q=clamp(prog(t,a,b-a-.6));ctx.fillStyle=K.track;for(let i=0;i<=q*40;i++){const p=pathPt(i/40);ctx.beginPath();ctx.arc(p[0],p[1],9,0,7);ctx.fill();}
  inAt(t,A.pitched-.2,p=>label(420,1270,'PITCHED',{size:50,col:C.gold,fg:C.navy,a:clamp(p)}));
  inAt(t,A.bounced-.2,p=>label(560,860,'BOUNCED',{size:50,col:'#38BDF8',fg:C.navy,a:clamp(p)}));
  inAt(t,A.pad2-.2,p=>label(820,760,'IMPACT',{size:50,col:C.red,fg:'#fff',a:clamp(p)}));
  headline(t,'THE REAL PATH',a+.05,{y:300,col:'#0369A1',fg:'#fff',size:104});}
function sPredict(t,a,b){sidePitch();stumps(990,1130,60);ctx.fillStyle='#F8FAFC';rr(810,880,70,250,20);ctx.globalAlpha=.35;ctx.fill();ctx.globalAlpha=1;
  ctx.fillStyle=K.track;for(let i=0;i<=40;i++){const p=pathPt(i/40);ctx.beginPath();ctx.arc(p[0],p[1],9,0,7);ctx.fill();}
  const q=clamp(prog(t,A.gone-1.2,1));ctx.fillStyle='rgba(255,200,61,.9)';for(let i=0;i<=q*12;i++){const p=predPt(i/12);ctx.beginPath();ctx.arc(p[0],p[1],11,0,7);ctx.fill();}
  ['SPEED','SWING','BOUNCE'].forEach((s,i)=>inAt(t,A.maths+.4+i*.35,p=>label(230+i*310,600,s,{size:52,col:C.navy,a:clamp(p)})));
  headline(t,'THE PREDICTION',a+.05,{y:300,col:C.gold,fg:C.navy,size:104});}
function sTwist(t,a,b){studio(t,{zoom:1.05,dim:.1});photoHost(t,{x:760,y:770,sc:1.02,enter:a,poses:[[a,'point'],[A.mm-.4,'shrug']],exprs:[[a,'suspicious'],[A.mm-.4,'smirk']]});
  inAt(t,A.mm-.5,p=>scaled(300,820,p,()=>bubble(0,0,360,150,'± A FEW MM',{size:62,col:'#FDE68A'})));
  note(300,1000,'Vendor accuracy claims are in millimetres',{size:26});headline(t,'THE TWIST',a+.05,{y:290,col:C.red,size:110});}
function sCall(t,a,b){bgStudio('#E0F2FE','#93C5FD');stumps(540,1300,170,{zone:t>A.half-.3});
  const bx=lerp(1000,540+170*.62+40,eOut(clamp(prog(t,A.half-.4,.8))));ball(bx,1000,95);
  inAt(t,A.half,p=>label(540,540,'LESS THAN HALF THE BALL',{size:56,col:C.navy,a:clamp(p)}));
  inAt(t,A.stays-.2,p=>label(540,1400,'ON-FIELD CALL STAYS',{size:58,col:C.gold,fg:C.navy,a:clamp(p)}));
  note(540,640,'ICC DRS playing conditions: 50% of the ball inside the zone',{size:28});headline(t,"UMPIRE'S CALL",a+.05,{y:300,col:C.navy,size:110});}
function sPayoff(t,a,b){studio(t,{zoom:lerp(1.03,1.1,eIO(prog(t,a,b-a)))});photoHost(t,{x:540,y:740,sc:1.1,enter:a,poses:[[a,'explain'],[A.pred-1,'explainWide']],exprs:[[a,'happy'],[A.pred-.8,'excited']]});
  if(t<A.pred-.6)headline(t,'LOST A REVIEW?',a+.05,{y:270,size:96,col:C.red});else headline(t,'YOU LOST TO\nA PREDICTION',A.pred-.6,{y:270,col:C.gold,fg:C.navy,size:96});dust(t,'rgba(255,220,140,.7)',40);}
