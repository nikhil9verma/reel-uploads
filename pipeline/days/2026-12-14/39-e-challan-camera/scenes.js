// ---------- reel 39: how a traffic camera sends an e-challan without any cop (ANPR + VAHAN) ----------
const K={road:'#374151',lane:'#F8FAFC',red:'#EF4444',green:'#22C55E',amber:'#F59E0B',plate:'#FFFFFF',cam:'#1F2937',scan:'#22D3EE',db:'#6366F1',ok:'#22C55E',bad:'#EF4444'};
const PLATE='KA 01 AB 1234';
const aw=(w,li,last=0)=>{let r=null;for(const x of WORDS)if(x[3]===li&&norm(x[0])===norm(w)){r=x[1];if(!last)return r;}if(r!==null)return r;console.error('anchor missing',w,li);return LS(li);};
function cam(x,y,s,{flash=0,eye=0,rot=0}={}){ctx.save();ctx.translate(x,y);ctx.fillStyle='#6B7280';ctx.fillRect(-s*.06,0,s*.12,s*1.6);ctx.rotate(rot);ctx.fillStyle=K.cam;rr(-s*.6,-s*.28,s*1.1,s*.5,s*.1);ctx.fill();ctx.fillStyle='#111827';rr(s*.4,-s*.2,s*.25,s*.34,s*.06);ctx.fill();
  ctx.fillStyle=eye?K.scan:'#0EA5E9';ctx.beginPath();ctx.arc(s*.52,-s*.03,s*.11,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(s*.55,-s*.06,s*.035,0,7);ctx.fill();
  ctx.fillStyle=K.red;ctx.beginPath();ctx.arc(-s*.45,-s*.15,s*.04,0,7);ctx.fill();
  if(flash>0){ctx.globalAlpha=flash;ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(s*.52,-s*.03,s*.6,0,7);ctx.fill();}ctx.restore();}
function plate(x,y,w,txt=PLATE,{n=99,dirt=0,hl=0}={}){ctx.save();ctx.translate(x,y);const h=w*.24;ctx.fillStyle=K.plate;rr(-w/2,-h/2,w,h,h*.15);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=w*.012;rr(-w/2,-h/2,w,h,h*.15);ctx.stroke();
  ctx.fillStyle='#111';ctx.font=`800 ${Math.min(h*.62,w*.085)}px Mont`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(txt.slice(0,n),0,h*.03);
  if(dirt){ctx.fillStyle='rgba(120,80,40,.75)';[[-.2,.05,.13],[.15,-.1,.1],[.32,.1,.09]].forEach(([dx,dy,r])=>{ctx.beginPath();ctx.arc(dx*w,dy*h*2,r*w*dirt,0,7);ctx.fill();});}
  if(hl){ctx.strokeStyle=K.scan;ctx.lineWidth=8;ctx.globalAlpha=hl;rr(-w/2-14,-h/2-14,w+28,h+28,12);ctx.stroke();}ctx.restore();}
function bike(x,y,s,col='#2563EB'){ctx.save();ctx.translate(x,y);ctx.strokeStyle='#111827';ctx.lineWidth=s*.08;[-s*.55,s*.55].forEach(wx=>{ctx.beginPath();ctx.arc(wx,s*.3,s*.28,0,7);ctx.stroke();});
  ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(-s*.55,s*.1);ctx.lineTo(-s*.1,-s*.25);ctx.lineTo(s*.45,-s*.2);ctx.lineTo(s*.55,s*.2);ctx.lineTo(-s*.2,s*.25);ctx.closePath();ctx.fill();
  ctx.fillStyle='#1F2937';rr(-s*.35,-s*.38,s*.5,s*.14,s*.05);ctx.fill();ctx.restore();}
function smsPhone(x,y,h,t,{show=1}={}){phone(x,y,h);ctx.save();ctx.translate(x,y);const w=h*.5;ctx.globalAlpha=show;ctx.fillStyle='#fff';rr(-w*.9/2*1.0,-h*.28,w*.9,h*.42,22);ctx.fill();
  ctx.fillStyle=K.red;ctx.font=`800 ${h*.035}px Mont`;ctx.textAlign='left';ctx.fillText('TRAFFIC e-CHALLAN',-w*.4,-h*.22);
  ctx.fillStyle='#111827';ctx.font=`500 ${h*.026}px Mont`;['Vehicle '+PLATE,'Offence: red light jump','View photo proof →'].forEach((l,i)=>ctx.fillText(l,-w*.4,-h*.16+i*h*.045));
  ctx.fillStyle='#CBD5E1';rr(-w*.4,-h*.02,w*.8,h*.13,10);ctx.fill();ctx.restore();bike(x,y+h*.045,h*.07);ctx.globalAlpha=1;}
function db(x,y,s,lab){ctx.save();ctx.translate(x,y);ctx.fillStyle=K.db;for(let i=2;i>=0;i--){ctx.beginPath();ctx.ellipse(0,i*s*.35,s*.6,s*.18,0,0,7);ctx.fill();ctx.fillRect(-s*.6,i*s*.35-s*.35,s*1.2,s*.35);}
  ctx.fillStyle='#A5B4FC';ctx.beginPath();ctx.ellipse(0,-s*.35,s*.6,s*.18,0,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.font=`800 ${s*.26}px Anton`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(lab,0,s*.25);ctx.restore();}
function buildScenes(){A={};
  A.cop=aw('cop',0);A.two=aw('two',0);A.buzzes=aw('buzzes',0);A.challan=aw('challan',0);A.photo=aw('photo',0);
  A.who=aw('who',1);A.camera=aw('camera',1);A.read=aw('read',1);
  A.stop=aw('stop',2);A.speed=aw('speed',2);A.helmet=aw('helmet',2);
  A.break_=aw('break',3);A.saves=aw('saves',3);A.time=aw('time',3);A.place=aw('place',3);
  A.software=aw('software',4);A.plate=aw('plate',4);A.letter=aw('letter',4);A.scanning=aw('scanning',4);
  A.vahan=aw('vahan',5);A.database=aw('database',5);A.owner=aw('owner',5);A.mobile=aw('mobile',5);
  A.twist=aw('twist',6);A.person=aw('person',6);A.checks=aw('checks',6);
  A.fooled=aw('fooled',7);A.dirty=aw('dirty',7);A.zero=aw('zero',7);A.wrong=aw('wrong',7);
  A.proof=aw('proof',8);A.date=aw('date',8);A.time8=aw('time',8);A.place8=aw('place',8);
  A.wrong9=aw('wrong',9);A.dispute=aw('dispute',9);A.parivahan=aw('parivahan',9);
  A.nobody=aw('nobody',10);A.reads=aw('reads',10);
  buildFromLines([sHook,sWho,sJunction,sSnap,sOCR,sVahan,sTwist,sFooled,sProof,sDispute,sPayoff],[1,0,0,0,0,0,1,0,0,0,1]);}
function sHook(t,a,b){studio(t,{zoom:lerp(1.12,1.03,eIO(prog(t,a,b-a))),dim:.15});
  photoHost(t,{x:820,y:800,sc:.98,poses:[[0,'shrug'],[A.buzzes-.3,'point']],exprs:[[0,'happy'],[A.buzzes,'surprised'],[A.photo,'suspicious']]});
  inAt(t,a+.1,p=>{if(t<A.buzzes-.2){ctx.save();ctx.globalAlpha=clamp(p);figure(300,900,150,'#1E3A8A');ctx.restore();cross(300,900,90,clamp(prog(t,A.cop,.4)));}});
  inAt(t,A.two-.1,p=>{if(t<A.buzzes-.2)scaled(300,1200,p,()=>label(0,0,'2 DAYS LATER...',{size:46,col:'#fff',fg:C.navy}));});
  inAt(t,A.buzzes-.2,p=>{const sh=t<A.buzzes+.6?Math.sin(t*60)*8:0;scaled(300+sh,880,p,()=>smsPhone(0,0,700,t));});
  headline(t,t<A.buzzes-.2?'NO COP STOPPED YOU':'STILL FINED?',.05,{y:280,size:100,col:C.navy});dust(t);}
function sWho(t,a,b){bgDark();const z=eIO(clamp(prog(t,a,1)));scaled(540,820,lerp(.8,1.15,z),()=>cam(0,0,320,{eye:t>A.read-.2}));
  inAt(t,A.camera-.1,p=>scaled(540,1250,p,()=>label(0,0,'A CAMERA...',{size:60,col:'#fff',fg:C.navy})));
  inAt(t,A.read-.1,p=>scaled(540,1360,p,()=>bigText(0,0,'THAT CAN READ',90,K.scan,{stroke:C.navy})));
  headline(t,'SO WHO CAUGHT YOU?',a+.05,{y:300,col:K.scan,fg:C.navy,size:100});}
function sJunction(t,a,b){bgDark();ctx.fillStyle=K.road;ctx.fillRect(0,520,1080,900);ctx.fillRect(390,420,300,1000);
  ctx.fillStyle=K.lane;ctx.fillRect(390,1080,300,14);for(let i=0;i<8;i++)ctx.fillRect(536,540+i*110,8,60);
  ctx.fillStyle='#111827';rr(740,560,90,230,18);ctx.fill();[K.red,K.amber,K.green].forEach((c,i)=>{ctx.fillStyle=i===0?c:'#374151';ctx.beginPath();ctx.arc(785,605+i*70,26,0,7);ctx.fill();});
  const by=lerp(1320,960,eIO(clamp(prog(t,a+.3,2.2))));scaled(470,by,1,()=>{ctx.rotate(-Math.PI/2);bike(0,0,90);});cam(180,560,120,{eye:1,rot:.3});
  inAt(t,A.stop-.1,p=>scaled(860,1090,p,()=>label(0,0,'STOP LINE',{size:42,col:'#fff',fg:C.navy})));
  inAt(t,A.speed-.1,p=>scaled(860,1200,p,()=>label(0,0,'SPEED',{size:42,col:C.gold,fg:C.navy})));
  inAt(t,A.helmet-.1,p=>scaled(860,1310,p,()=>label(0,0,'HELMET',{size:42,col:K.scan,fg:C.navy})));
  headline(t,'EYES AT THE JUNCTION',a+.05,{y:300,col:C.gold,fg:C.navy,size:96});}
function sSnap(t,a,b){bgDark();const f=t>A.saves-.1?Math.max(0,1-(t-A.saves+.1)*3):0;cam(250,560,150,{flash:f,eye:1,rot:.25});
  inAt(t,A.saves-.1,p=>scaled(560,960,p,()=>{ctx.fillStyle='#fff';rr(-330,-260,660,500,16);ctx.fill();ctx.fillStyle='#475569';rr(-300,-230,600,380,8);ctx.fill();bike(0,-20,120);plate(0,110,200);
    ctx.fillStyle='#111827';ctx.font='700 26px Mont';ctx.textAlign='left';ctx.fillText(t>A.time-.1?'14-12-2026  18:42:07':'',-300,195);ctx.textAlign='right';ctx.fillText(t>A.place-.1?'JUNCTION CAM 12':'',300,195);}));
  inAt(t,A.break_-.1,p=>scaled(540,1340,p,()=>label(0,0,'RULE BROKEN → CLICK',{size:50,col:K.red,fg:'#fff'})));
  note(540,1420,'Illustration; details are made up',{size:24,col:'rgba(255,255,255,.7)'});
  headline(t,'SNAP!',a+.05,{y:300,col:K.red,fg:'#fff',size:120});}
function sOCR(t,a,b){bgStudio('#E0F2FE','#7DD3FC');const z=eIO(clamp(prog(t,A.plate-.3,.8)));
  ctx.fillStyle='#475569';rr(140,500,800,500,20);ctx.fill();scaled(540,lerp(690,720,z),lerp(1,1,z),()=>bike(0,0,200));plate(540,lerp(900,760,z)+0,lerp(220,700,z),PLATE,{hl:clamp(prog(t,A.plate-.3,.4))});
  if(t>A.letter-.2){const n=Math.min(PLATE.length,Math.floor((t-A.letter+.2)*9));ctx.fillStyle=C.navy;ctx.font='800 92px Mont';ctx.textAlign='center';ctx.fillText(PLATE.slice(0,n)+(n<PLATE.length?'_':''),540,1140);
    const sx=540-700/2+ (n/PLATE.length)*700;ctx.fillStyle='rgba(34,211,238,.5)';ctx.fillRect(sx-4,680,8,170);}
  inAt(t,A.software-.1,p=>scaled(540,1290,p,()=>label(0,0,'NUMBER PLATE RECOGNITION',{size:44,col:C.navy,fg:'#fff'})));
  inAt(t,A.scanning-.1,p=>scaled(540,1380,p,()=>label(0,0,'LIKE SCANNING TEXT',{size:40,col:K.scan,fg:C.navy})));
  headline(t,'READING YOUR PLATE',a+.05,{y:300,col:C.navy,fg:'#fff',size:100});}
function sVahan(t,a,b){bgDark();const m=eIO(clamp(prog(t,a+.1,.9)));plate(lerp(540,540,m),lerp(560,700,m),lerp(500,320,m));
  inAt(t,A.vahan-.2,p=>scaled(540,1000,p,()=>db(0,0,220,'VAHAN')));
  inAt(t,A.database-.1,p=>scaled(540,1220,p,()=>{ctx.fillStyle='#fff';ctx.font='600 34px Mont';ctx.textAlign='center';ctx.fillText("India's vehicle database",0,0);}));
  inAt(t,A.owner-.1,p=>scaled(250,1340,p,()=>label(0,0,'OWNER ✓',{size:46,col:K.ok,fg:C.navy})));
  inAt(t,A.mobile-.1,p=>scaled(790,1340,p,()=>label(0,0,'MOBILE NO. ✓',{size:46,col:K.ok,fg:C.navy})));
  headline(t,'WHO OWNS IT?',a+.05,{y:300,col:K.db,fg:'#fff',size:112});}
function sTwist(t,a,b){studio(t,{zoom:1.05,dim:.15});photoHost(t,{x:820,y:780,sc:1.0,enter:a,poses:[[a,'point'],[A.person-.3,'explain']],exprs:[[a,'suspicious'],[A.person,'surprised']]});
  inAt(t,A.person-.2,p=>scaled(290,860,p,()=>{ctx.fillStyle='#0F172A';rr(-200,-140,400,260,16);ctx.fill();ctx.fillStyle='#475569';rr(-180,-120,360,200,8);ctx.fill();plate(0,-20,200);figure(0,260,120,'#0EA5E9');}));
  inAt(t,A.checks-.1,p=>{tick(430,760,46,clamp(p));scaled(290,1240,p,()=>label(0,0,'HUMAN CHECK',{size:46,col:C.gold,fg:C.navy}));});
  headline(t,'THE TWIST',a+.05,{y:280,col:C.red,fg:'#fff',size:110});}
function sFooled(t,a,b){bgDark();
  inAt(t,A.dirty-.2,p=>scaled(540,640,p,()=>plate(0,0,560,PLATE,{dirt:1})));
  inAt(t,A.zero-.2,p=>{scaled(540,900,p,()=>{ctx.font='800 110px Mont';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff';ctx.fillText('0',-170,0);ctx.fillText('O',170,0);ctx.fillStyle=C.gold;ctx.font='800 70px Mont';ctx.fillText('≠',0,0);});
    note(540,1010,'zero vs letter O',{size:30,col:'rgba(255,255,255,.75)'});});
  inAt(t,A.wrong-.2,p=>{scaled(540,1210,p,()=>{figure(-120,0,110,'#64748B');bubble(120,-20,300,90,'NOT ME!',{size:44,col:'#fff'});});cross(420,1180,40,clamp(p));});
  headline(t,'CAMERAS GET FOOLED',a+.05,{y:300,col:K.bad,fg:'#fff',size:100});}
function sProof(t,a,b){bgStudio('#FEF3C7','#FCD34D');scaled(540,900,1,()=>paper(0,0,560,700,-.03,0,null));
  ctx.fillStyle=C.navy;ctx.font='800 44px Anton';ctx.textAlign='center';ctx.fillText('e-CHALLAN',540,640);
  const items=[['PHOTO PROOF',A.proof],['DATE',A.date],['TIME',A.time8],['PLACE',A.place8]];
  items.forEach(([s,at_],i)=>{if(t>at_-.2){ctx.fillStyle=C.navy;ctx.font='700 40px Mont';ctx.textAlign='left';ctx.fillText(s,380,740+i*110);tick(330,728+i*110,28,clamp(prog(t,at_-.2,.4)));}});
  note(540,1330,'Required by Rule 167A, Central Motor Vehicles Rules (2021)',{size:26});
  headline(t,'PROOF OR NO FINE',a+.05,{y:300,col:'#92400E',fg:'#fff',size:104});}
function sDispute(t,a,b){bgStudio('#DCFCE7','#86EFAC');phone(540,880,720);
  ctx.save();ctx.fillStyle='#fff';rr(540-150,880-250,300,480,20);ctx.fill();ctx.fillStyle='#166534';ctx.font='800 34px Mont';ctx.textAlign='center';ctx.fillText('GRIEVANCE',540,700);
  ctx.fillStyle='#E5E7EB';[0,1,2].forEach(i=>{rr(540-120,740+i*80,240,50,10);ctx.fill();});ctx.fillStyle='#166534';rr(540-90,1000,180,60,30);ctx.fill();ctx.fillStyle='#fff';ctx.font='800 28px Mont';ctx.fillText('SUBMIT',540,1040);ctx.restore();
  inAt(t,A.dispute-.1,p=>scaled(540,1250,p,()=>label(0,0,'DISPUTE IT',{size:56,col:'#166534',fg:'#fff'})));
  inAt(t,A.parivahan-.1,p=>scaled(540,1350,p,()=>label(0,0,'echallan.parivahan.gov.in',{size:40,col:'#fff',fg:C.navy})));
  headline(t,'WRONG CHALLAN?',a+.05,{y:300,col:'#166534',fg:'#fff',size:108});}
function sPayoff(t,a,b){studio(t,{zoom:lerp(1.03,1.1,eIO(prog(t,a,b-a)))});photoHost(t,{x:800,y:760,sc:1.05,enter:a,poses:[[a,'explain'],[A.reads-.4,'point']],exprs:[[a,'happy'],[A.reads,'smirk']]});
  cam(300,820,170,{eye:1,rot:.2});inAt(t,A.reads-.1,p=>scaled(290,1200,p,()=>plate(0,0,300)));
  headline(t,'A CAMERA THAT READS',a+.05,{y:280,col:C.gold,fg:C.navy,size:100});dust(t,'rgba(255,220,140,.7)',40);}
