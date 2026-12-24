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
// ---------- reel 67: the first SMS said Merry Christmas (control channel, 140 bytes, Hindi/emoji = 70) ----------
const RED='#DC2626',XG='#14532D';
function snow(t,n=46,a=.85){ctx.save();ctx.fillStyle='#fff';for(let i=0;i<n;i++){const y=(rand(i+4)*H+t*(60+rand(i)*90))%H,x=rand(i+9)*W+Math.sin(t+i)*26;ctx.globalAlpha=a*(.4+.6*rand(i+7));ctx.beginPath();ctx.arc(x,y,4+rand(i+2)*8,0,7);ctx.fill();}ctx.restore();}
function brick(x,y,s,msg='',buzz=0){ctx.save();ctx.translate(x+(buzz?Math.sin(buzz*70)*5:0),y);ctx.scale(s,s);ctx.fillStyle='#111827';ctx.fillRect(120,-420,18,190);
  ctx.fillStyle='#1F2937';ctx.shadowColor='rgba(0,0,0,.4)';ctx.shadowBlur=36;rr(-170,-250,340,520,40);ctx.fill();ctx.shadowBlur=0;ctx.strokeStyle='#4B5563';ctx.lineWidth=6;ctx.stroke();
  ctx.fillStyle='#A3E635';rr(-140,-215,280,150,12);ctx.fill();ctx.fillStyle='#1A2E05';ctx.font='700 40px Mont';ctx.textAlign='center';ctx.textBaseline='middle';msg.split('\n').forEach((l,i,L)=>ctx.fillText(l,0,-140+(i-(L.length-1)/2)*50));
  ctx.fillStyle='#CBD5E1';for(let r=0;r<4;r++)for(let c=0;c<3;c++){rr(-125+c*90,-35+r*68,70,48,10);ctx.fill();}ctx.restore();}
function env(x,y,s,col='#fff',rot=0){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);ctx.fillStyle=col;rr(-50,-34,100,68,8);ctx.fill();ctx.strokeStyle=RED;ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(-46,-28);ctx.lineTo(0,8);ctx.lineTo(46,-28);ctx.stroke();ctx.restore();}
function smile(x,y,r){ctx.save();ctx.translate(x,y);ctx.fillStyle=C.gold;ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fill();ctx.fillStyle='#3B2403';ctx.beginPath();ctx.arc(-r*.34,-r*.2,r*.12,0,7);ctx.arc(r*.34,-r*.2,r*.12,0,7);ctx.fill();ctx.strokeStyle='#3B2403';ctx.lineWidth=r*.12;ctx.lineCap='round';ctx.beginPath();ctx.arc(0,r*.05,r*.5,.35,2.8);ctx.stroke();ctx.restore();}
function roads(t,{voice=1,side=1,env0=-1,dots=1}={}){ // two channels between phone and tower
  phone(170,1010,430,{});tower(910,1200,300,'#CBD5E1');waves(910,770,30,t);
  ctx.globalAlpha=voice;ctx.fillStyle='#334155';rr(300,690,500,190,30);ctx.fill();ctx.globalAlpha=1;
  ctx.globalAlpha=side;ctx.fillStyle='#065F46';rr(300,1020,500,84,30);ctx.fill();ctx.strokeStyle='#34D399';ctx.lineWidth=6;ctx.stroke();
  if(dots)for(let k=0;k<3;k++){const p=(t*.45+k/3)%1;ctx.fillStyle='#A7F3D0';ctx.beginPath();ctx.arc(320+460*(k%2?1-p:p),1062,12,0,7);ctx.fill();}ctx.globalAlpha=1;}
function buildScenes(){A={};
  A.first0=aw("first",0);A.merry0=aw('Merry',0);A.rep0=aw('reply.',0);
  A.dec1=aw('December,',1);A.wt1=aw('weighed',1);A.kilo1=aw('kilos.',1);
  A.eng2=aw('engineer',2);A.comp2=aw('computer,',2);A.send2=aw('not',2);
  A.how3=aw('how',3);A.not3=aw('Not',3);A.voice3=aw('voice',3);
  A.whis4=aw('whispering',4);A.side4=aw('side',4);A.call4=aw('call',4);
  A.bare5=aw('barely',5);A.slip5=aw('slipped',5);
  A.tiny6=aw('tiny.',6);A.hun6=aw('hundred',6);A.all6=aw('all.',6);
  A.twist=aw('twist.',7);A.hin7=aw('Hindi',7);A.emo7=aw('emoji,',7);A.sev7=aw('seventy.',7);
  A.dbl8=aw('double',8);
  A.side9=aw('side',9);A.otp9=aw('OTP',9);A.data9=aw('data',9);
  A.skip10=aw('skip',10);A.real10=aw('real',10);A.two10=aw('two',10);
  buildFromLines([sHook,sParty,sTyped,sRoad,sWhisper,sSlip,sGrid,sTwist,sBits,sOtp,sPayoff],[1,0,0,0,0,0,0,1,0,0,1]);}
function sHook(t,a,b){bgStudio('#14532D','#052E16');snow(t);const bz=t>A.merry0&&t<A.merry0+.7?t:0;brick(285,905,1.2,t>A.merry0-.1?'MERRY\nCHRISTMAS':'1 NEW\nMESSAGE',bz);
  photoHost(t,{x:810,y:800,sc:1.0,enter:0,poses:[[0,'point'],[A.rep0-.8,'explain']],exprs:[[0,'excited'],[A.rep0-.7,'surprised']]});
  inAt(t,A.rep0-.5,p=>scaled(290,1275,p,()=>{ctx.rotate(-.05);label(0,0,"COULDN'T REPLY",{size:76,col:RED,fg:'#fff'});}));
  headline(t,'WORLD\'S FIRST SMS',.02,{y:270,col:RED,fg:'#fff',size:120});}
function sParty(t,a,b){bgStudio('#FEE2E2','#FCA5A5');inAt(t,a+.1,p=>scaled(290,800,p,()=>{ctx.fillStyle='#fff';ctx.shadowColor='rgba(0,0,0,.25)';ctx.shadowBlur=30;rr(-190,-230,380,460,26);ctx.fill();ctx.shadowBlur=0;ctx.fillStyle=RED;rr(-190,-230,380,120,26);ctx.fill();txt('DECEMBER',0,-168,66,'#fff');txt('3',0,20,230,C.navy);txt('1992',0,175,72,'#64748B');}));
  const k=clamp(prog(t,A.wt1-.4,.5));ctx.fillStyle='#475569';rr(560,1210,440,60,20);ctx.fill();ctx.fillStyle='#94A3B8';rr(530,1170+6*k,500,34,14);ctx.fill();ctx.fillStyle='#0F172A';rr(640,1270,280,110,18);ctx.fill();
  txt((2.1*eOut(k)).toFixed(1)+' KG',780,1326,66,'#4ADE80');brick(780,lerp(800,905,eOut(k)),.98,'READY');
  inAt(t,A.kilo1-.2,p=>scaled(290,1210,p,()=>label(0,0,'2 KILOS!',{size:100,col:C.navy,fg:C.gold})));headline(t,'A PHONE THIS HEAVY',a+.05,{y:290,col:C.navy,fg:'#fff',size:104});}
function sTyped(t,a,b){bgStudio('#DBEAFE','#93C5FD');ctx.fillStyle='#92400E';rr(90,1240,900,50,12);ctx.fill();ctx.fillRect(150,1290,40,130);ctx.fillRect(890,1290,40,130);
  person(210,1240,2.5,C.blue,{arms:.1+.06*Math.sin(t*16)});ctx.fillStyle='#D6D3D1';rr(420,740,540,410,30);ctx.fill();ctx.fillStyle='#0F172A';rr(455,775,470,320,14);ctx.fill();ctx.fillStyle='#A8A29E';rr(590,1150,200,60,8);ctx.fill();ctx.fillStyle='#E7E5E4';rr(450,1200,480,44,10);ctx.fill();
  const M='Merry Christmas',n=Math.floor(clamp((t-a-.3)/1.9)*M.length);ctx.font='700 44px Mont';ctx.fillStyle='#4ADE80';ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillText('> '+M.slice(0,n)+(Math.sin(t*12)>0?'_':''),472,930);
  inAt(t,A.eng2-.2,p=>scaled(210,660,p,()=>label(0,0,'AGE 22',{size:72,col:C.navy,fg:C.gold})));
  inAt(t,A.send2-.2,p=>scaled(690,600,p,()=>label(0,0,"PHONES COULDN'T SEND",{size:58,col:RED,fg:'#fff'})));
  headline(t,'TYPED ON A COMPUTER',a+.05,{y:290,col:C.blue,fg:'#fff',size:100});}
function sRoad(t,a,b){bgDark();roads(t,{side:.12,dots:0});txt('VOICE LINE',550,785,76,'#fff');cross(550,785,96,prog(t,A.not3-.05,.35));
  if(t<A.not3+.4)inAt(t,a+.2,p=>env(440+60*Math.sin(t*3),600,1.3*p));bigText(550,1190,'?',200,C.gold,{stroke:C.navy,sc:1+.06*Math.sin(t*8)});
  headline(t,'HOW DID IT TRAVEL?',a+.05,{y:290,col:C.gold,fg:C.navy,size:108});}
function sWhisper(t,a,b){bgDark();const v=t<A.side4-.2?.5:.25;roads(t,{voice:v});ctx.globalAlpha=v+.3;txt('VOICE LINE',550,785,64,'#94A3B8');ctx.globalAlpha=1;
  inAt(t,A.whis4-.2,p=>{if(t<A.side4-.2){scaled(330,560,p,()=>bubble(0,0,260,110,'you there?',{size:52}));if(t>A.whis4+.5)bubble(740,560,220,110,'yes!',{size:52,tail:-1});}});
  inAt(t,A.side4-.2,p=>scaled(550,1175,p,()=>label(0,0,'SIDE CHANNEL',{size:70,col:'#059669',fg:'#fff'})));
  if(t>A.call4-.2){const q=(t*1.1)%1;ctx.fillStyle=C.gold;ctx.beginPath();ctx.arc(780-460*q,1062,24,0,7);ctx.fill();inAt(t,A.call4,p=>scaled(330,600,p,()=>label(0,0,'INCOMING CALL',{size:62,col:'#22C55E',fg:'#fff'})));}
  headline(t,'ALWAYS WHISPERING',a+.05,{y:290,col:'#059669',fg:'#fff',size:110});note(540,1370,'Simplified: networks call these control or signalling channels',{size:27,col:'rgba(255,255,255,.75)'});}
function sSlip(t,a,b){bgStudio('#D1FAE5','#6EE7B7');ctx.fillStyle='#064E3B';rr(-40,830,1160,250,20);ctx.fill();ctx.strokeStyle='#34D399';ctx.lineWidth=8;ctx.stroke();for(let k=0;k<2;k++){const p=(t*.35+k/2)%1;ctx.fillStyle='#A7F3D0';ctx.beginPath();ctx.arc(-40+1160*p,955,22,0,7);ctx.fill();}
  if(t<A.slip5-.1)inAt(t,A.bare5-.2,p=>scaled(540,955,p,()=>txt('MOSTLY EMPTY',0,0,110,'#fff')));
  for(let i=0;i<5;i++){const s0=A.slip5-.2+i*.32,q=eOut(prog(t,s0,.45));if(q<=0)continue;const x=150+i*185+Math.max(0,t-A.slip5)*24;env(((x+60)%1200)-60+0,lerp(560,955,q),1.45,'#fff',(1-q)*.5);}
  inAt(t,A.slip5+.3,p=>scaled(540,1230,p,()=>label(0,0,'TINY MESSAGES',{size:96,col:C.navy,fg:C.gold})));
  headline(t,'A CLEVER IDEA',a+.05,{y:290,col:'#065F46',fg:'#fff',size:122});}
function sGrid(t,a,b){bgStudio('#EDE9FE','#C4B5FD');const n=Math.floor(160*eOut(clamp(prog(t,A.hun6-.5,1.2))));for(let i=0;i<160;i++){const x=110+(i%16)*54,y=560+Math.floor(i/16)*54;ctx.fillStyle=i<n?'#7C3AED':'rgba(255,255,255,.65)';rr(x,y,46,46,8);ctx.fill();if(i<n)txt('MERRYCHRISTMAS'[i%14],x+23,y+25,30,'#fff');}
  inAt(t,A.hun6-.3,p=>bigText(540,1230,String(n),210*Math.min(p,1.05),'#5B21B6',{stroke:'#fff'}));txt('LETTERS PER SMS',540,1375,58,C.navy);
  headline(t,'TINY MEANT TINY',a+.05,{y:290,col:'#5B21B6',fg:'#fff',size:118});}
function sTwist(t,a,b){studio(t,{zoom:1.05,dim:.3});photoHost(t,{x:820,y:800,sc:1.0,enter:a,poses:[[a,'point'],[A.hin7-.3,'explain']],exprs:[[a,'suspicious'],[A.sev7-.3,'surprised']]});
  inAt(t,A.hin7-.2,p=>scaled(190,640,p,()=>{ctx.fillStyle='#fff';rr(-95,-95,190,190,30);ctx.fill();ctx.font='700 120px "Noto Sans Devanagari",Lohit Devanagari,sans-serif';ctx.fillStyle=RED;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('अ',0,8);}));
  inAt(t,A.emo7-.2,p=>scaled(430,640,p,()=>smile(0,0,95)));
  const q=clamp(prog(t,A.sev7-.45,.6));bigText(300,960,String(Math.round(lerp(160,70,eOut(q)))),280,q>.5?RED:'#5B21B6',{stroke:'#fff'});inAt(t,A.sev7,p=>scaled(300,1170,p,()=>label(0,0,'THAT\'S THE NEW LIMIT',{size:54,col:RED,fg:'#fff'})));
  headline(t,'THE TWIST',a+.05,{y:280,col:RED,fg:'#fff',size:120});}
function sBits(t,a,b){bgStudio('#FEF3C7','#FCD34D');const R=(y,ch,n,col,p)=>{ctx.fillStyle='#fff';rr(90,y-85,170,170,26);ctx.fill();ctx.font='700 105px "Noto Sans Devanagari",Lohit Devanagari,Mont,sans-serif';ctx.fillStyle=col;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(ch,175,y+6);for(let i=0;i<Math.round(n*p);i++){ctx.fillStyle=col;rr(300+(i%8)*86,y-80+Math.floor(i/8)*86,74,74,12);ctx.fill();}};
  R(660,'A',7,C.blue,clamp(prog(t,a+.1,.5)));label(800,800,'7 BITS',{size:64,col:C.blue,fg:'#fff'});R(1000,'अ',16,RED,clamp(prog(t,a+.6,.7)));inAt(t,A.dbl8-.2,p=>scaled(560,1210,p,()=>label(0,0,'16 BITS: MORE THAN DOUBLE',{size:70,col:RED,fg:'#fff'})));
  note(540,1350,'One SMS carries 140 bytes. Longer messages are split into parts.',{size:28});headline(t,'SAME BOX, BIGGER LETTERS',a+.05,{y:300,col:C.navy,fg:C.gold,size:88});}
function sOtp(t,a,b){bgStudio('#E0F2FE','#7DD3FC');tower(880,1330,420,'#475569');waves(880,730,30,t,'rgba(3,105,161,');phone(330,930,860,{xray:0});ctx.fillStyle='#0F172A';rr(134,560,392,735,30);ctx.fill();
  const off=clamp(prog(t,A.data9-.2,.3));txt('MOBILE DATA',260,660,40,'#CBD5E1');ctx.fillStyle=off>.5?'#475569':'#22C55E';rr(390,632,104,56,28);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(lerp(466,418,off),660,23,0,7);ctx.fill();
  const q=eOut(prog(t,A.otp9-.6,.6));if(q>0&&q<1)env(lerp(860,330,q),lerp(740,880,q),1.2);inAt(t,A.otp9-.1,p=>scaled(330,880,p,()=>{ctx.fillStyle='#fff';rr(-175,-95,350,190,26);ctx.fill();txt('YOUR BANK',0,-50,36,'#64748B');txt('OTP 4 8 2 9 1 6',0,20,56,C.navy);}));
  inAt(t,A.data9,p=>scaled(330,1140,p,()=>label(0,0,'DATA OFF',{size:72,col:RED,fg:'#fff'})));inAt(t,A.data9+.5,p=>{scaled(790,1395,p,()=>label(0,0,'STILL ARRIVES',{size:60,col:G,fg:'#fff'}));});
  headline(t,'THE SIDE DOOR IS OPEN',a+.05,{y:290,col:'#0369A1',fg:'#fff',size:94});}
function sPayoff(t,a,b){bgStudio('#14532D','#052E16');snow(t);photoHost(t,{x:810,y:800,sc:1.0,enter:a,poses:[[a,'explain'],[A.two10-.3,'point']],exprs:[[a,'happy'],[A.real10-.2,'smirk'],[A.two10-.2,'happy']]});
  phone(285,890,800,{});ctx.fillStyle='#F1F5F9';rr(103,560,364,655,28);ctx.fill();
  inAt(t,A.skip10-.1,p=>{if(t<A.real10-.2)scaled(285,820,p,()=>{ctx.fillStyle='#CBD5E1';rr(-150,-130,300,260,24);ctx.fill();txt('FORWARDED',0,-20,54,'#64748B');txt('MANY TIMES',0,50,54,'#64748B');});});cross(285,1050,60,t<A.real10-.2?prog(t,A.skip10+.4,.3):0);
  inAt(t,A.real10-.15,p=>scaled(285,820,p,()=>{ctx.fillStyle='#22C55E';rr(-165,-110,330,220,34);ctx.fill();txt('Merry',0,-42,76,'#fff');txt('Christmas',0,44,76,'#fff');}));inAt(t,A.two10-.1,p=>scaled(285,1050,p,()=>label(0,0,'JUST 2 WORDS',{size:58,col:RED,fg:'#fff'})));
  headline(t,'SEND A REAL SMS',a+.05,{y:280,col:RED,fg:'#fff',size:122});}
