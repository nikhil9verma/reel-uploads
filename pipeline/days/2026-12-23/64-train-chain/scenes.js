const aw=(w,li,last=0)=>{let r=null;for(const x of WORDS)if(x[3]===li&&norm(x[0])===norm(w)){r=x[1];if(!last)return r;}if(r!==null)return r;console.error('anchor missing',w,li);return LS(li);};
const G='#16A34A',SKIN='#A9714B',STEEL='#94A3B8';
function txt(s,x,y,size,col,font='Anton'){ctx.save();ctx.font=`${size}px ${font}`;ctx.fillStyle=col;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(s,x,y);ctx.restore();}
function path(P,w,col){ctx.save();ctx.strokeStyle=col;ctx.lineWidth=w;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();P.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();ctx.restore();}
function bolt(x,y,s,col=C.gold,a=1){ctx.save();ctx.globalAlpha=a;ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle=col;ctx.beginPath();[[10,-60],[-34,8],[-4,8],[-14,60],[34,-14],[4,-14]].forEach(([a,b],i)=>i?ctx.lineTo(a,b):ctx.moveTo(a,b));ctx.closePath();ctx.fill();ctx.restore();}
function puff(x,y,t,{n=9,R=150,dir=0,spread=.7,col='255,255,255',s=1,k=0}={}){ctx.save();for(let i=0;i<n;i++){const p=(t*1.5+i/n+k)%1,a=dir+(rand(i+3)-.5)*spread*2;ctx.fillStyle=`rgba(${col},${.8*(1-p)})`;ctx.beginPath();ctx.arc(x+Math.cos(a)*R*p*s,y+Math.sin(a)*R*p*s,(10+38*p)*s,0,7);ctx.fill();}ctx.restore();}
function spark(x,y,t,n=10,R=70,col='#FDE047'){ctx.save();ctx.strokeStyle=col;ctx.lineWidth=6;ctx.lineCap='round';for(let i=0;i<n;i++){const p=(t*3+rand(i))%1,a=rand(i+20)*6.28;ctx.globalAlpha=1-p;ctx.beginPath();ctx.moveTo(x+Math.cos(a)*R*p,y+Math.sin(a)*R*p);ctx.lineTo(x+Math.cos(a)*R*(p+.28),y+Math.sin(a)*R*(p+.28));ctx.stroke();}ctx.restore();}
function person(x,y,s,col='#F59E0B',{arms=0,walk=0,hair='#1F1410',cap=null,legs='#1E3A8A',stache=0,grey=0}={}){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.strokeStyle=legs;ctx.lineWidth=22;ctx.lineCap='round';const w=Math.sin(walk)*18;ctx.beginPath();ctx.moveTo(-13,-55);ctx.lineTo(-15+w,-8);ctx.moveTo(13,-55);ctx.lineTo(15-w,-8);ctx.stroke();ctx.strokeStyle=col;ctx.lineWidth=17;ctx.beginPath();ctx.moveTo(-28,-112);ctx.lineTo(-54,-74-arms*80);ctx.moveTo(28,-112);ctx.lineTo(54,-74-arms*80);ctx.stroke();ctx.fillStyle=col;rr(-34,-126,68,78,18);ctx.fill();ctx.fillStyle=SKIN;ctx.beginPath();ctx.arc(0,-155,29,0,7);ctx.fill();ctx.fillStyle=grey?'#CBD5E1':hair;ctx.beginPath();ctx.arc(0,-163,30,Math.PI,0);ctx.fill();if(cap){ctx.fillStyle=cap;ctx.beginPath();ctx.arc(0,-165,32,Math.PI,0);ctx.fill();ctx.fillRect(-4,-170,46,9);}
  ctx.fillStyle='#111';ctx.beginPath();ctx.arc(-10,-153,3.5,0,7);ctx.arc(10,-153,3.5,0,7);ctx.fill();if(stache){ctx.fillStyle=grey?'#E2E8F0':'#111';rr(-15,-144,30,8,4);ctx.fill();}ctx.restore();}
function card(x,y,w,h,s,size,col,fg,p){scaled(x,y,p,()=>{ctx.fillStyle=col;ctx.shadowColor='rgba(0,0,0,.25)';ctx.shadowBlur=24;rr(-w/2,-h/2,w,h,26);ctx.fill();ctx.shadowBlur=0;txt(s,0,3,size,fg);});}
// ---------- reel 64: what the train alarm chain really does (air brake pipe, vent valve, hissing coach, manual reset, bridge) ----------
const RED='#DC2626',AIR='#38BDF8';
function wheel(x,y,r,ang,col='#334155'){ctx.save();ctx.translate(x,y);ctx.rotate(ang);ctx.fillStyle=col;ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fill();ctx.strokeStyle=STEEL;ctx.lineWidth=r*.14;ctx.stroke();ctx.lineWidth=r*.12;for(let k=0;k<3;k++){ctx.rotate(Math.PI/3);ctx.beginPath();ctx.moveTo(-r*.8,0);ctx.lineTo(r*.8,0);ctx.stroke();}ctx.fillStyle=STEEL;ctx.beginPath();ctx.arc(0,0,r*.22,0,7);ctx.fill();ctx.restore();}
// coach: (x,y) = centre of the rail line; 640 wide at s=1
function coach(x,y,s,ang=0,{col='#1D4ED8',eng=0,pipe=0,t=0}={}){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle='#1E293B';ctx.fillRect(-300,-78,600,26);for(const w of [-235,-155,155,235])wheel(w,-34,34,ang);if(pipe){ctx.fillStyle=AIR;ctx.fillRect(-335,-74,670,14);}
  ctx.fillStyle=eng?'#B91C1C':col;rr(-320,-300,640,225,eng?50:22);ctx.fill();ctx.fillStyle='#E2E8F0';ctx.fillRect(-320,-150,640,16);if(eng){ctx.fillStyle='#BAE6FD';rr(200,-265,95,75,14);ctx.fill();ctx.fillStyle=C.gold;ctx.beginPath();ctx.arc(302,-120,16,0,7);ctx.fill();}else{ctx.fillStyle='#FEF3C7';for(let k=0;k<6;k++){rr(-245+k*84,-262,60,72,8);ctx.fill();}ctx.fillStyle='#93C5FD';ctx.fillRect(-306,-262,36,180);ctx.fillRect(270,-262,36,180);}ctx.restore();}
function river(y,t){ctx.fillStyle='#0C4A6E';ctx.fillRect(0,y,W,H-y);ctx.strokeStyle='rgba(186,230,253,.45)';ctx.lineWidth=7;for(let r=0;r<9;r++){ctx.beginPath();for(let x=-40;x<=W+40;x+=20)ctx.lineTo(x,y+40+r*70+Math.sin(x*.02+t*2+r)*9);ctx.globalAlpha=1-r*.08;ctx.stroke();}ctx.globalAlpha=1;}
function bridge(y,t){ctx.fillStyle='#475569';ctx.fillRect(0,y,W,14);ctx.fillRect(0,y+130,W,20);for(let x=-60;x<W+100;x+=160)path([[x,y+140],[x+80,y+14],[x+160,y+140]],12,'#64748B');}
function crawler(x,y,s,t){ctx.save();ctx.translate(x,y);ctx.scale(s,s);const m=Math.sin(t*6)*12;ctx.lineCap='round';ctx.strokeStyle='#1E3A8A';ctx.lineWidth=26;ctx.beginPath();ctx.moveTo(-70,-18);ctx.lineTo(-120+m,-6);ctx.lineTo(-165+m,-2);ctx.stroke();ctx.strokeStyle='#F97316';ctx.lineWidth=46;ctx.beginPath();ctx.moveTo(-60,-26);ctx.lineTo(40,-36);ctx.stroke();ctx.lineWidth=18;ctx.beginPath();ctx.moveTo(36,-30);ctx.lineTo(80-m,-4);ctx.lineTo(118-m,-6);ctx.stroke();ctx.fillStyle=SKIN;ctx.beginPath();ctx.arc(84,-50,27,0,7);ctx.fill();ctx.fillStyle='#1F1410';ctx.beginPath();ctx.arc(82,-58,28,Math.PI*.95,-.1);ctx.fill();ctx.restore();}
function handle(x,y,s,pull=0){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle='#E2E8F0';rr(-190,-130,380,110,20);ctx.fill();ctx.strokeStyle='#64748B';ctx.lineWidth=5;ctx.stroke();txt('PULL CHAIN TO STOP TRAIN',0,-74,30,RED);const d=pull*90;ctx.strokeStyle=STEEL;ctx.lineWidth=12;for(const sx of [-110,110]){for(let k=0;k<4;k++){ctx.beginPath();ctx.ellipse(sx,-4+k*(20+d/4),9,14+d/9,0,0,7);ctx.stroke();}}ctx.fillStyle=RED;rr(-150,70+d,300,56,28);ctx.fill();ctx.fillStyle='rgba(255,255,255,.35)';rr(-130,78+d,260,14,7);ctx.fill();ctx.restore();}
function armHand(x,y,s,rot=0){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);ctx.fillStyle=C.blue;rr(-60,90,120,260,24);ctx.fill();ctx.fillStyle=SKIN;rr(-56,-10,112,130,40);ctx.fill();for(let k=0;k<4;k++){rr(-54+k*28,-46,25,80,12);ctx.fill();}ctx.restore();}
function gauge(x,y,r,v){ctx.save();ctx.translate(x,y);ctx.fillStyle='#fff';ctx.shadowColor='rgba(0,0,0,.35)';ctx.shadowBlur=30;ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fill();ctx.shadowBlur=0;ctx.strokeStyle=C.navy;ctx.lineWidth=r*.08;ctx.stroke();const an=q=>Math.PI*(.8+1.4*q);ctx.lineWidth=r*.12;ctx.strokeStyle=RED;ctx.beginPath();ctx.arc(0,0,r*.76,an(0),an(.45));ctx.stroke();ctx.strokeStyle=G;ctx.beginPath();ctx.arc(0,0,r*.76,an(.75),an(1));ctx.stroke();for(let k=0;k<=5;k++)txt(k,Math.cos(an(k/5))*r*.54,Math.sin(an(k/5))*r*.54,r*.17,C.navy);ctx.rotate(an(v));ctx.strokeStyle=C.orange;ctx.lineWidth=r*.06;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-r*.15,0);ctx.lineTo(r*.7,0);ctx.stroke();ctx.fillStyle=C.navy;ctx.beginPath();ctx.arc(0,0,r*.1,0,7);ctx.fill();ctx.restore();txt('AIR PRESSURE',x,y+r*.42,r*.13,'#64748B');}
function pads(x,y,r,ang,grip){wheel(x,y,r,ang);for(const s of [-1,1]){ctx.save();ctx.translate(x+s*(r+lerp(80,28,grip)),y);ctx.fillStyle=RED;rr(-24,-r*.45,48,r*.9,14);ctx.fill();ctx.fillStyle='#64748B';ctx.fillRect(s>0?24:-84,-14,60,28);ctx.restore();}}
function sky(a='#7DD3FC',b='#E0F2FE'){const g=ctx.createLinearGradient(0,0,0,1200);g.addColorStop(0,a);g.addColorStop(1,b);ctx.fillStyle=g;ctx.fillRect(0,0,W,H);}
function buildScenes(){A={};
  A.stuck0=aw('stuck',0);A.crawl0=aw('crawling',0);A.pulled0=aw('pulled',0);
  A.mum1=aw('Mumbai,',1);A.year1=aw('twenty',1);A.what1=aw('what',1);
  A.driver2=aw('driver.',2);A.pipe2=aw('pipe',2);A.air2=aw('air.',2);
  A.every3=aw('every',3);A.press3=aw('pressure',3);A.off3=aw('off.',3);
  A.pull4=aw('Pull',4);A.valve4=aw('valve',4);A.hiss4=aw('Hiss.',4);A.rush4=aw('rushes',4);
  A.grip5=aw('grip.',5);A.eng5=aw('engine,',5);A.fall5=aw('fall.',5);
  A.stops6=aw('stops.',6);A.which6=aw('which',6);A.staff6=aw('staff',6);A.hiss6=aw('hissing',6);
  A.twist=aw('twist.',7);A.let7=aw('Letting',7);A.none7=aw('nothing.',7);A.lock7=aw('locked',7);
  A.reach8=aw('reach',8);A.reset8=aw('reset',8);A.river8=aw('river.',8);
  A.one9=aw('one',9);A.your9=aw('your',9);A.behind9=aw('behind',9);
  A.real10=aw('emergency?',10);A.late10=aw('Late',10);A.dont10=aw("Don't.",10);A.jail10=aw('jail.',10);
  buildFromLines([sHook,sNear,sPipe,sKeep,sHiss,sNeedle,sWhich,sTwist,sReset,sDelay,sPayoff],[1,0,0,0,0,0,0,1,0,0,1]);}
function sHook(t,a,b){sky('#F59E0B','#FDE68A');river(1190,t);bridge(1010,t);coach(190,1012,1.15,0);coach(950,1012,1.15,0,{col:'#1E40AF'});crawler(lerp(150,330,clamp(prog(t,0,5))),1006,1.05,t);
  photoHost(t,{x:815,y:830,sc:.8,poses:[[0,'shock'],[A.pulled0-.3,'point']],exprs:[[0,'surprised'],[A.pulled0-.2,'serious']]});
  inAt(t,A.crawl0-.2,p=>{scaled(300,1130,p,()=>label(0,0,'HE IS UNDER IT',{size:58,col:RED,fg:'#fff'}));});
  inAt(t,A.pulled0-.3,p=>{ctx.save();ctx.globalAlpha=clamp(p);handle(265,640,1.0*p,clamp(prog(t,A.pulled0,.3)));ctx.restore();});
  headline(t,'STUCK ON A BRIDGE',.05,{y:280,size:104,col:RED,fg:'#fff'});}
function sNear(t,a,b){sky();const p=clamp(prog(t,a,.7));ctx.fillStyle='#86EFAC';ctx.fillRect(0,1080,W,H);river(1220,t);bridge(1080,t);const mv=eOut(p);for(let k=0;k<3;k++)coach(-300+mv*560+k*560,1082,.82,0,{eng:k===2});
  inAt(t,A.mum1-.2,q=>{if(t<A.what1-.1)scaled(330,520,q,()=>label(0,0,'NEAR MUMBAI',{size:76,col:C.navy,fg:C.gold}));});
  inAt(t,A.year1-.1,q=>{if(t<A.what1-.1)scaled(790,660,q,()=>label(0,0,'2022',{size:130,col:C.red,fg:'#fff'}));});
  if(t>A.what1-.15){const q=pop(t,A.what1-.15);handle(400,650,1.3*q,.12+.12*Math.sin(t*6));scaled(860,680,q,()=>txt('?',0,0,330,C.red));}
  note(540,1370,'Godan Express, Kalu river bridge (Titwala-Khadavli). Source: Mint, PTI',{size:27,col:'#fff'});
  headline(t,'THIS REALLY HAPPENED',a+.05,{y:300,col:C.navy,fg:'#fff',size:96});}
function sPipe(t,a,b){bgStudio('#E0F2FE','#BAE6FD');handle(300,600,1.0,.1);
  path([[300,740],[300,850],[790,850],[790,760]],12,t<A.driver2?'#64748B':'#CBD5E1');ctx.save();ctx.translate(790,620);ctx.fillStyle='#B91C1C';rr(-150,-130,300,270,40);ctx.fill();ctx.fillStyle='#BAE6FD';rr(-115,-100,230,130,20);ctx.fill();ctx.restore();ctx.save();ctx.beginPath();ctx.rect(675,520,230,130);ctx.clip();person(790,775,1.15,'#0F766E',{cap:'#1E293B'});ctx.restore();txt('DRIVER',790,705,52,'#fff');
  cross(540,850,74,prog(t,A.driver2-.15,.4));
  const q=clamp(prog(t,A.pipe2-.4,.5));if(q>0){path([[300,740],[300,lerp(740,1190,clamp(q*2))]],26,AIR);ctx.save();ctx.globalAlpha=q;ctx.fillStyle='#CBD5E1';rr(60,1120,960,180,90);ctx.fill();ctx.fillStyle=AIR;rr(80,1140,920,140,70);ctx.fill();for(let k=0;k<18;k++){const x=100+((k*53+t*260)%880);ctx.fillStyle='rgba(255,255,255,.85)';ctx.beginPath();ctx.arc(x,1165+rand(k)*90,11,0,7);ctx.fill();}ctx.restore();}
  inAt(t,A.air2-.35,z=>scaled(640,1040,z,()=>label(0,0,'A PIPE FULL OF AIR',{size:66,col:C.navy,fg:'#7DD3FC'})));
  headline(t,'NOT WIRED TO THE DRIVER',a+.05,{y:300,col:C.blue,fg:'#fff',size:88});}
function sKeep(t,a,b){sky('#BAE6FD','#F0F9FF');ctx.fillStyle='#A8A29E';ctx.fillRect(0,838,W,40);const o=(t-a)*170;for(let k=0;k<5;k++)coach(1240-k*560+o*.6,840,.84,t*8,{eng:k===0,pipe:1});
  for(let k=0;k<12;k++){const x=((k*110+t*420)%1180)-50;ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(x,784,7,0,7);ctx.fill();}
  inAt(t,A.every3-.2,p=>scaled(540,960,p,()=>label(0,0,'ONE PIPE, EVERY COACH',{size:58,col:AIR,fg:C.navy})));
  inAt(t,Math.min(A.press3-.2,a+1.2),p=>{ctx.save();ctx.globalAlpha=clamp(p);pads(330,1210,130,t*8,0);gauge(800,1200,150*Math.min(p,1.05),1);ctx.restore();});
  inAt(t,A.off3-.25,p=>scaled(330,1395,p,()=>label(0,0,'BRAKES OFF',{size:62,col:G,fg:'#fff'})));
  headline(t,'AIR HOLDS THEM OFF',a+.05,{y:300,col:C.navy,fg:'#fff',size:104});}
function sHiss(t,a,b){bgStudio('#FEF3C7','#FDE68A');shake(t,A.hiss4,.6,14);const p=eOut(clamp(prog(t,A.pull4-.05,.35)));handle(330,670,1.1,p);armHand(330,835+p*95,.95);
  ctx.fillStyle='#94A3B8';rr(590,900,440,200,60);ctx.fill();ctx.fillStyle=AIR;rr(610,920,400,160,50);ctx.fill();const o=clamp(prog(t,A.valve4-.1,.3));ctx.fillStyle='#475569';ctx.fillRect(740,820,140,90);ctx.save();ctx.translate(740,820);ctx.rotate(-o*1.1);ctx.fillStyle=RED;rr(0,-26,150,30,10);ctx.fill();ctx.restore();
  if(t>A.valve4)puff(820,800,t,{n:22,R:330,dir:-Math.PI/2,spread:.55,s:1.15,col:'56,189,248'});
  inAt(t,A.valve4-.1,q=>{if(t<A.hiss4)scaled(800,1180,q,()=>label(0,0,'VALVE OPENS',{size:58,col:C.navy,fg:'#fff'}));});
  inAt(t,A.hiss4-.05,q=>scaled(620,1290,q,()=>{ctx.rotate(-.06);bigText(0,0,'HISSSSS',190,C.blue,{stroke:'#fff'});}));
  headline(t,'PULL IT...',a+.05,{y:290,col:RED,fg:'#fff',size:130});}
function sNeedle(t,a,b){bgDark();const g=clamp(prog(t,a+.1,A.grip5-a+.2)),v=1-.45*eIO(clamp(prog(t,A.eng5-.2,A.fall5-A.eng5+.3)));const te=Math.min(t,A.grip5+.6);pads(300,740,190,te*(8-5*g),g);if(g>.9&&t<A.eng5+1)for(const s of [-1,1])spark(300+s*200,740,t+s,10,90);
  inAt(t,A.grip5-.2,p=>scaled(300,1010,p,()=>label(0,0,'BRAKES GRIP',{size:60,col:RED,fg:'#fff'})));
  inAt(t,A.eng5-.5,p=>{gauge(740,1060,250*Math.min(p,1.04),v);});
  inAt(t,A.fall5-.3,p=>scaled(740,1380,p,()=>label(0,0,'THE DRIVER SEES THIS',{size:54,col:C.gold,fg:C.navy})));
  headline(t,'LESS AIR = BRAKES',a+.05,{y:290,col:C.orange,fg:'#fff',size:108});}
function sWhich(t,a,b){sky();const hy=t>A.hiss6-.35;for(let k=0;k<4;k++){const y=690+k*210;ctx.fillStyle='#A8A29E';ctx.fillRect(0,y,W,12);for(let j=0;j<3;j++)coach(190+j*350,y,.5,0,{eng:k===0&&j===2,col:(k===2&&j===1&&hy)?C.orange:'#1D4ED8'});}
  if(t>A.which6-.1&&t<A.hiss6-.3)for(let k=0;k<5;k++){const f=pop(t,A.which6-.1+k*.12);scaled([190,540,890,190,890][k],[600,810,1020,1230,1230][k],f,()=>txt('?',0,0,150,C.red));}
  if(hy)puff(540,1050,t,{n:12,R:170,dir:Math.PI/2,spread:1.4,col:'255,255,255'});const p=clamp(prog(t,A.staff6-.2,A.hiss6-A.staff6+.5));if(t>A.staff6-.3){person(lerp(-60,330,p),1115,.95,'#F97316',{cap:'#1E293B',walk:p<1?t*12:0,arms:hy?.7:0});}
  if(hy)waves(400,990,20,t,'rgba(255,59,78,',3);inAt(t,A.hiss6-.25,q=>scaled(700,1175,q,()=>label(0,0,'HISS = THIS ONE',{size:52,col:C.orange,fg:'#fff'})));
  headline(t,'WHICH COACH?',a+.05,{y:300,col:C.navy,fg:C.gold,size:124});}
function sTwist(t,a,b){studio(t,{zoom:1.05,dim:.25});const r=clamp(prog(t,A.let7,.4));handle(290,640,1.0,1-r*.9);armHand(290,880+r*900,.8);
  photoHost(t,{x:800,y:800,sc:1.0,enter:a,poses:[[a,'point'],[A.none7-.2,'shrug'],[A.lock7-.2,'explain']],exprs:[[a,'suspicious'],[A.none7-.2,'serious']]});
  inAt(t,A.lock7-.25,p=>{ctx.save();ctx.globalAlpha=1;padlock(280,980,130*p,{col:C.gold,glow:.6});ctx.restore();puff(280,1090,t,{n:10,R:150,dir:Math.PI/2,spread:.9});scaled(285,1200,p,()=>label(0,0,'STAYS OPEN',{size:68,col:RED,fg:'#fff'}));});
  headline(t,'LET GO? TOO LATE',a+.05,{y:280,col:RED,fg:'#fff',size:106});}
function sReset(t,a,b){sky('#FDBA74','#FFEDD5');river(1130,t);bridge(960,t);coach(540,962,1.5,0);const q=clamp(prog(t,A.reset8-.1,.5));crawler(lerp(120,430,clamp(prog(t,a,A.reset8-a))),958,1.25,t<A.reset8?t:0);
  ctx.save();ctx.translate(660,905);ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(0,0,40,0,7);ctx.fill();ctx.rotate(q*Math.PI/2);ctx.fillStyle=q<1?RED:G;ctx.fillRect(-32,-10,64,20);ctx.restore();if(q<.9)puff(690,930,t,{n:8,R:120,dir:.4,spread:.8});
  inAt(t,A.reset8-.1,p=>scaled(700,1060,p,()=>label(0,0,'RESET BY HAND',{size:62,col:G,fg:'#fff'})));
  inAt(t,A.river8-.4,p=>scaled(540,1300,p,()=>label(0,0,'RIVER BELOW',{size:76,col:'#0C4A6E',fg:'#BAE6FD'})));
  headline(t,'SOMEONE MUST GO THERE',a+.05,{y:300,col:C.navy,fg:'#fff',size:90});}
function sDelay(t,a,b){bgStudio('#FEE2E2','#FECACA');const L=[[690,a,'YOUR TRAIN','#1D4ED8',A.your9-.2],[970,A.behind9-.6,'TRAIN BEHIND','#7C3AED',A.behind9-.3],[1250,A.behind9-.3,'AND BEHIND THAT','#0F766E',A.behind9]];
  L.forEach(([y,s0,s,c,ls],i)=>{ctx.fillStyle='#A8A29E';ctx.fillRect(0,y,W,14);const p=eOut(clamp(prog(t,s0,.7)));const off=lerp(-900,0,p);coach(220+off,y,.62,0,{col:c});coach(640+off,y,.62,0,{eng:1});if(p>.5){ctx.fillStyle='#1E293B';rr(945,y-210,60,130,16);ctx.fill();ctx.fillRect(969,y-80,12,82);ctx.fillStyle=Math.sin(t*8)>-.3?'#EF4444':'#7F1D1D';ctx.beginPath();ctx.arc(975,y-175,21,0,7);ctx.fill();ctx.fillStyle='#14532D';ctx.beginPath();ctx.arc(975,y-116,21,0,7);ctx.fill();}inAt(t,ls,q=>scaled(400,y+58,q,()=>label(0,0,s,{size:42,col:C.navy,fg:'#fff'})));});
  headline(t,'ONE PULL, MANY LATE',a+.05,{y:300,col:RED,fg:'#fff',size:104});}
function sPayoff(t,a,b){bgStudio('#DCFCE7','#BBF7D0');photoHost(t,{x:810,y:800,sc:1.0,enter:a,poses:[[a,'explain'],[A.late10-.2,'shrug'],[A.jail10-.6,'point']],exprs:[[a,'serious'],[A.late10,'smirk'],[A.jail10-.5,'serious']]});
  inAt(t,a+.15,p=>card(280,610,440,180,'EMERGENCY',74,'#fff',C.navy,p));tick(470,530,52,prog(t,A.real10+.1,.4));
  inAt(t,A.late10-.15,p=>card(280,840,440,180,'LATE FRIEND',74,'#fff',C.navy,p));cross(470,760,52,prog(t,A.dont10-.1,.4));
  inAt(t,A.jail10-.9,p=>scaled(280,1090,p,()=>{ctx.fillStyle='#1E293B';rr(-220,-130,440,260,26);ctx.fill();txt('UP TO 1 YEAR',0,-20,72,C.gold);txt('or up to ₹1,000 fine, or both',0,60,27,'#fff','Mont');ctx.fillStyle='rgba(148,163,184,.3)';for(let k=0;k<6;k++)ctx.fillRect(-190+k*74,-130,8,260);}));
  note(270,1262,'Railways Act, Section 141',{size:26});
  headline(t,'WHEN TO PULL IT',a+.05,{y:280,col:G,fg:'#fff',size:112});}
