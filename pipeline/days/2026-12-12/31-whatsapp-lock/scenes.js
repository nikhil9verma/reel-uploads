// ---------- reel 31: how the WhatsApp lock works (end-to-end encryption) + backup twist ----------
const K={wa:'#22C55E',dk:'#065F46',bad:'#F43F5E',sky:'#38BDF8',key:'#FACC15',chat:'#DCFCE7'};
const aw=(w,li,last=0)=>{let r=null;for(const x of WORDS)if(x[3]===li&&norm(x[0])===norm(w)){r=x[1];if(!last)return r;}if(r!==null)return r;console.error('anchor missing',w,li);return LS(li);};
function bigPhone(x,y,h,fn){ctx.save();ctx.translate(x,y);const w=h*.5;ctx.shadowColor='rgba(0,0,0,.35)';ctx.shadowBlur=40;ctx.fillStyle='#111827';rr(-w/2,-h/2,w,h,h*.07);ctx.fill();ctx.shadowBlur=0;
  ctx.fillStyle='#F8FAFC';rr(-w/2+h*.02,-h/2+h*.02,w-h*.04,h-h*.04,h*.055);ctx.fill();ctx.fillStyle='#111827';rr(-w*.12,-h/2+h*.035,w*.24,h*.02,h*.01);ctx.fill();
  ctx.save();rr(-w/2+h*.02,-h/2+h*.02,w-h*.04,h-h*.04,h*.055);ctx.clip();fn(w,h);ctx.restore();ctx.restore();}
function server(x,y,s){ctx.save();ctx.translate(x,y);for(let i=0;i<3;i++){ctx.fillStyle='#1E293B';rr(-s/2,-s*.6+i*s*.42,s,s*.36,s*.06);ctx.fill();ctx.fillStyle=i===1?K.wa:K.sky;ctx.beginPath();ctx.arc(-s*.35,-s*.42+i*s*.42,s*.04,0,7);ctx.fill();
  ctx.fillStyle='#475569';rr(-s*.1,-s*.46+i*s*.42,s*.45,s*.06,s*.03);ctx.fill();}ctx.restore();}
function keyIcon(x,y,s,col=K.key,rot=0){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.strokeStyle=col;ctx.fillStyle=col;ctx.lineWidth=s*.12;ctx.beginPath();ctx.arc(-s*.45,0,s*.25,0,7);ctx.stroke();
  ctx.fillRect(-s*.2,-s*.06,s*.75,s*.12);ctx.fillRect(s*.35,0,s*.1,s*.22);ctx.fillRect(s*.15,0,s*.1,s*.16);ctx.restore();}
function cloud(x,y,s,col='#fff'){ctx.save();ctx.translate(x,y);ctx.fillStyle=col;ctx.beginPath();ctx.arc(-s*.28,s*.05,s*.24,0,7);ctx.arc(0,-s*.12,s*.32,0,7);ctx.arc(s*.3,s*.05,s*.24,0,7);ctx.fill();rr(-s*.52,s*.02,s*1.04,s*.27,s*.12);ctx.fill();ctx.restore();}
function chatBubble(x,y,w,txt,{mine=0,size=36,col}={}){ctx.save();ctx.font=`600 ${size}px Mont`;const h=size*1.9;ctx.fillStyle=col||(mine?'#D9FDD3':'#fff');ctx.shadowColor='rgba(0,0,0,.15)';ctx.shadowBlur=12;rr(x-w/2,y-h/2,w,h,size*.5);ctx.fill();ctx.shadowBlur=0;
  ctx.fillStyle='#0F172A';ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillText(txt,x-w/2+size*.6,y+2);ctx.restore();}
function dashArrow(x0,y0,x1,y1,t,col){ctx.save();ctx.strokeStyle=col;ctx.lineWidth=8;ctx.setLineDash([24,18]);ctx.lineDashOffset=-t*80;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();ctx.setLineDash([]);
  const an=Math.atan2(y1-y0,x1-x0);ctx.fillStyle=col;ctx.translate(x1,y1);ctx.rotate(an);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(-34,-20);ctx.lineTo(-34,20);ctx.fill();ctx.restore();}
function scramble(t,n){const c='x9#@!kQ$%&Zr7*Lp?';let s='';for(let i=0;i<n;i++)s+=c[(Math.floor(t*12)+i*7)%c.length];return s;}
function buildScenes(){A={};
  A.lock=aw('lock',0);A.even=aw('even',0);A.how=aw('how',0);A.servers=aw('servers',1);A.peeking=aw('peeking',1);
  A.two=aw('two',2);A.public=aw('public',2);A.private=aw('private',2);A.shared=aw('shared',3);A.never=aw('never',3);
  A.friend=aw('friend',4);A.snaps=aw('snaps',4);A.gibberish=aw('gibberish',5);A.useless=aw('useless',5);
  A.twist=aw('twist',6);A.leak=aw('leak',6);A.backup=aw('backup',6);A.drive=aw('drive',7);A.not=aw('not',7);A.unless=aw('unless',7);
  A.settings=aw('settings',8);A.chats=aw('chats',8);A.chatb=aw('backup',8);A.turn=aw('turn',8);
  A.journey=aw('journey',9);A.phone9=aw('phone',9);A.unlocked=aw('unlocked',9);A.everything=aw('everything',9);
  A.real=aw('real',10);A.backup10=aw('backup',10);
  buildFromLines([sHook,sServers,sKeys,sShare,sFriend,sGibberish,sTwist,sBackup,sSteps,sPhone,sPayoff],[1,0,0,0,0,0,1,0,0,0,1]);}
function sHook(t,a,b){studio(t,{zoom:lerp(1.12,1.03,eIO(prog(t,a,b-a))),dim:.15});photoHost(t,{x:800,y:800,sc:.98,poses:[[0,'point'],[A.how-.4,'shrug']],exprs:[[0,'suspicious'],[A.how-.4,'surprised']]});
  inAt(t,.05,p=>scaled(330,760,p,()=>{ctx.fillStyle='#FEF9C3';rr(-270,-110,540,220,30);ctx.fill();padlock(0,-30,90,{col:'#A16207'});ctx.font='600 30px Mont';ctx.fillStyle='#713F12';ctx.textAlign='center';ctx.fillText('Messages are end-to-end',0,55);ctx.fillText('encrypted',0,92);}));
  inAt(t,A.even-.1,p=>scaled(330,1010,p,()=>label(0,0,"NOT EVEN WHATSAPP?",{size:50,col:K.wa,fg:C.navy})));
  headline(t,'THIS LITTLE LOCK',.05,{y:280,size:104,col:C.navy});dust(t);}
function sServers(t,a,b){bgDark();inAt(t,a+.05,p=>scaled(170,850,p,()=>bigPhone(0,0,380,(w,h)=>{chatBubble(0,-h*.1,w*.8,'Hi!',{mine:1,size:28});})));
  inAt(t,a+.15,p=>scaled(910,850,p,()=>bigPhone(0,0,380,()=>{})));inAt(t,a+.1,p=>scaled(540,820,p,()=>server(0,0,230)));
  const mp=clamp(prog(t,a+.4,1.6));ctx.save();ctx.globalAlpha=mp<1?1:0;chatBubble(lerp(260,800,eIO(mp)),640,140,'Hi!',{mine:1,size:34});ctx.restore();
  inAt(t,A.servers-.1,p=>label(540,1060,"WHATSAPP'S SERVERS",{size:46,col:K.wa,fg:C.navy,a:clamp(p)}));
  inAt(t,A.peeking-.2,p=>scaled(540,1250,p,()=>bigText(0,0,'PEEKING?',120,C.gold,{stroke:'#0B0D1E'})));headline(t,'WHAT STOPS THEM?',a+.05,{y:300,col:K.bad,fg:'#fff',size:104});}
function sKeys(t,a,b){bgStudio('#DCFCE7','#86EFAC');bigPhone(540,690,420,(w,h)=>{ctx.font='600 26px Mont';ctx.fillStyle='#334155';ctx.textAlign='center';ctx.fillText('Installing...',0,-h*.3);ctx.fillStyle=K.wa;rr(-w*.35,-h*.24,w*.7*clamp(prog(t,a,1.2)),20,10);ctx.fill();});
  inAt(t,A.two-.1,p=>scaled(540,1010,p,()=>bigText(0,0,'2 KEYS',110,C.navy,{stroke:'#fff'})));
  inAt(t,A.public-.1,p=>scaled(270,1200,p,()=>{padlock(0,0,130,{col:K.sky,open:1});label(0,140,'PUBLIC LOCK',{size:40,col:K.sky,fg:C.navy});}));
  inAt(t,A.private-.1,p=>scaled(810,1200,p,()=>{keyIcon(0,0,170);label(0,140,'PRIVATE KEY',{size:40,col:K.key,fg:C.navy});}));
  headline(t,'YOUR PHONE MAKES',a+.05,{y:300,col:K.dk,fg:'#fff',size:100});}
function sShare(t,a,b){bgDark();inAt(t,a+.05,p=>scaled(540,1060,p,()=>bigPhone(0,0,440,(w,h)=>{keyIcon(0,0,130,K.key);})));
  [[180,560],[540,520],[900,560]].forEach(([x,y],i)=>{const pp=clamp(prog(t,A.shared-.2+i*.15,.6));if(pp>0){ctx.save();ctx.globalAlpha=pp;padlock(lerp(540,x,eIO(pp)),lerp(900,y,eIO(pp)),90,{col:K.sky,open:1});ctx.restore();}});
  inAt(t,A.shared+.2,p=>label(540,740,'SHARED WITH ANYONE',{size:44,col:K.sky,fg:C.navy,a:clamp(p)}));
  inAt(t,A.never-.1,p=>{tick(720,1060,46,clamp(p));});inAt(t,A.never,p=>scaled(540,1340,p,()=>label(0,0,'KEY NEVER LEAVES YOUR PHONE',{size:46,col:K.key,fg:C.navy})));
  headline(t,'LOCK: SHARED',a+.05,{y:300,col:K.sky,fg:C.navy,size:110});}
function sFriend(t,a,b){bgStudio('#E0F2FE','#7DD3FC');inAt(t,a+.05,p=>scaled(300,900,p,()=>bigPhone(0,0,640,(w,h)=>{ctx.font='600 26px Mont';ctx.fillStyle='#334155';ctx.textAlign='center';ctx.fillText('FRIEND',0,-h*.32);chatBubble(0,-h*.1,w*.82,'Party at 8? 🎉',{mine:1,size:28});})));
  inAt(t,A.snaps-.3,p=>{const pp=clamp(prog(t,A.snaps-.3,.6));padlock(lerp(820,420,eIO(pp)),lerp(560,800,eIO(pp)),lerp(150,80,eIO(pp)),{col:K.sky,glow:pp>.95?.6:0});});
  if(t>A.snaps+.3)shake(t,A.snaps+.3,.25,6);inAt(t,A.snaps+.3,p=>scaled(780,1150,p,()=>label(0,0,'LOCKED WITH YOUR LOCK',{size:42,col:C.navy})));
  headline(t,'YOUR FRIEND TEXTS',a+.05,{y:300,col:'#0369A1',fg:'#fff',size:100});}
function sGibberish(t,a,b){bgDark();inAt(t,a+.05,p=>scaled(540,780,p,()=>server(0,0,260)));
  inAt(t,a+.3,p=>scaled(540,1030,p,()=>{ctx.fillStyle='#1E293B';rr(-330,-55,660,110,24);ctx.fill();ctx.font='700 52px Mont';ctx.fillStyle=K.wa;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(scramble(t,14),0,4);}));
  inAt(t,A.gibberish,p=>label(540,1150,'SCRAMBLED',{size:44,col:'#fff',fg:C.navy,a:clamp(p)}));
  inAt(t,A.useless-.15,p=>scaled(540,1330,p,()=>bigText(0,0,'USELESS',130,K.bad,{stroke:'#fff'})));headline(t,'SERVER SEES THIS',a+.05,{y:300,col:K.wa,fg:C.navy,size:104});}
function sTwist(t,a,b){studio(t,{zoom:1.05,dim:.15});photoHost(t,{x:780,y:780,sc:1.0,enter:a,poses:[[a,'point'],[A.leak-.3,'explain']],exprs:[[a,'suspicious'],[A.leak,'surprised']]});
  inAt(t,A.leak-.3,p=>scaled(270,760,p,()=>{cloud(0,0,300,'rgba(255,255,255,.95)');padlock(0,30,90,{col:K.bad,crack:clamp(prog(t,A.backup,.6))});}));
  inAt(t,A.backup,p=>label(270,1000,'YOUR BACKUP',{size:46,col:K.bad,fg:'#fff',a:clamp(p)}));
  headline(t,'THE TWIST',a+.05,{y:280,col:C.red,fg:'#fff',size:110});}
function sBackup(t,a,b){bgStudio('#FFE4E6','#FDA4AF');inAt(t,a+.05,p=>scaled(540,780,p,()=>{cloud(0,0,520,'#fff');ctx.font='44px Anton';ctx.fillStyle=C.navy;ctx.textAlign='center';ctx.fillText('CHAT BACKUP',0,40);}));
  inAt(t,A.drive-.2,p=>scaled(540,1040,p,()=>label(0,0,'GOOGLE DRIVE / iCLOUD',{size:46,col:C.navy})));
  inAt(t,A.not-.1,p=>{padlock(780,640,110,{col:K.bad,open:1});cross(860,560,40,clamp(p));});
  inAt(t,A.unless-.1,p=>scaled(540,1240,p,()=>label(0,0,'NOT E2E UNLESS YOU TURN IT ON',{size:44,col:K.bad,fg:'#fff'})));
  note(540,1340,'WhatsApp: end-to-end encrypted backup is optional',{size:26});headline(t,'BACKUPS',a+.05,{y:300,col:K.bad,fg:'#fff',size:120});}
function sSteps(t,a,b){bgStudio('#F1F5F9','#CBD5E1');bigPhone(540,860,860,(w,h)=>{const st=[['Settings',A.settings],['Chats',A.chats],['Chat backup',A.chatb],['End-to-end encrypted backup',A.turn]];
    st.forEach(([s,at],i)=>{const y=-h*.3+i*h*.14,on=t>at-.1;ctx.fillStyle=on?'#DCFCE7':'#fff';rr(-w*.44,y-h*.05,w*.88,h*.1,18);ctx.fill();ctx.strokeStyle=on?K.wa:'#CBD5E1';ctx.lineWidth=4;rr(-w*.44,y-h*.05,w*.88,h*.1,18);ctx.stroke();
      ctx.font=`600 ${i===3?24:30}px Mont`;ctx.fillStyle='#0F172A';ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillText(s,-w*.4,y+2);ctx.fillStyle='#94A3B8';ctx.textAlign='right';ctx.fillText('›',w*.4,y+2);});
    const tp=clamp(prog(t,A.turn+.2,.4));const ty=-h*.3+4*h*.14;ctx.fillStyle=tp>.5?K.wa:'#CBD5E1';rr(-w*.12,ty-h*.03,w*.24,h*.06,h*.03);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(lerp(-w*.07,w*.07,tp),ty,h*.024,0,7);ctx.fill();
    ctx.font='700 26px Mont';ctx.fillStyle='#0F172A';ctx.textAlign='center';ctx.fillText('TURN ON',0,ty+h*.06);});
  headline(t,'SWITCH IT ON',a+.05,{y:300,col:K.wa,fg:C.navy,size:110});}
function sPhone(t,a,b){bgDark();inAt(t,a+.05,p=>scaled(300,880,p,()=>{chatBubble(0,-120,380,'🔒 → 📱',{size:40,col:'#DCFCE7'});tick(170,-120,34,1);}));
  inAt(t,a+.2,p=>label(300,1060,'GUARDS THE JOURNEY',{size:40,col:K.wa,fg:C.navy,a:clamp(p)}));
  inAt(t,A.phone9-.2,p=>scaled(780,820,p,()=>bigPhone(0,0,460,(w,h)=>{padlock(0,-h*.1,90,{col:K.bad,open:1});chatBubble(0,h*.15,w*.8,'All chats',{size:24});})));
  inAt(t,A.unlocked,p=>label(780,1100,'UNLOCKED PHONE',{size:40,col:K.bad,fg:'#fff',a:clamp(p)}));
  inAt(t,A.everything-.1,p=>scaled(540,1320,p,()=>bigText(0,0,'SEES EVERYTHING',100,C.gold,{stroke:'#0B0D1E'})));headline(t,'NOT YOUR PHONE',a+.05,{y:300,col:K.bad,fg:'#fff',size:104});}
function sPayoff(t,a,b){studio(t,{zoom:lerp(1.03,1.1,eIO(prog(t,a,b-a)))});photoHost(t,{x:560,y:740,sc:1.1,enter:a,poses:[[a,'explain'],[A.backup10-.5,'explainWide']],exprs:[[a,'happy'],[A.backup10-.3,'smirk']]});
  inAt(t,A.real-.2,p=>scaled(180,760,p,()=>padlock(0,0,150,{col:K.wa,glow:.6})));
  inAt(t,A.backup10-.3,p=>scaled(900,760,p,()=>{cloud(0,0,220,'rgba(255,255,255,.95)');padlock(0,20,70,{col:K.wa});}));
  if(t<A.backup10-.3)headline(t,'THE LOCK IS REAL',a+.05,{y:270,size:100,col:C.navy});else headline(t,'LOCK THE\nBACKUP TOO',A.backup10-.3,{y:270,col:C.gold,fg:C.navy,size:96});dust(t,'rgba(255,220,140,.7)',40);}
