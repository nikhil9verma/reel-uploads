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
// ---------- reel 66: does a slower fan cut the bill? (resistor vs electronic regulator, Kerala EMC test, BLDC) ----------
const RED='#DC2626';
function fan(x,y,s,ang,{col='#92400E',hub='#B45309',glow=0,rod=1,blur=0}={}){ctx.save();ctx.translate(x,y);ctx.scale(s,s);if(rod){ctx.fillStyle='#64748B';ctx.fillRect(-9,-190,18,170);ctx.beginPath();ctx.moveTo(-42,-190);ctx.lineTo(42,-190);ctx.lineTo(18,-140);ctx.lineTo(-18,-140);ctx.closePath();ctx.fill();}
  if(blur){ctx.fillStyle=`rgba(146,64,14,${.16*blur})`;ctx.beginPath();ctx.ellipse(0,0,330,92,0,0,7);ctx.fill();}
  for(let g=0;g<(blur>.5?3:1);g++){ctx.globalAlpha=g?.28/g:1;for(let k=0;k<3;k++){const a=ang-g*.22+k*2.0944,c=Math.cos(a),n=Math.sin(a);const px=-n*36,py=c*36*.3;ctx.fillStyle=k?shade(col,-.08*k):col;ctx.beginPath();ctx.moveTo(c*62+px*.6,(n*62)*.28+py*.6);ctx.lineTo(c*330+px,(n*330)*.28+py);ctx.lineTo(c*330-px,(n*330)*.28-py);ctx.lineTo(c*62-px*.6,(n*62)*.28-py*.6);ctx.closePath();ctx.fill();}}
  ctx.globalAlpha=1;if(glow){ctx.shadowColor='#F97316';ctx.shadowBlur=90*glow;}ctx.fillStyle=glow?'#F97316':hub;ctx.beginPath();ctx.ellipse(0,-10,82,52,0,0,7);ctx.fill();ctx.shadowBlur=0;ctx.fillStyle='rgba(255,255,255,.25)';ctx.beginPath();ctx.ellipse(-20,-28,34,12,-.2,0,7);ctx.fill();ctx.restore();}
function regBox(x,y,s,heat=0,sp=1){ctx.save();ctx.translate(x,y);ctx.scale(s,s);if(heat){ctx.shadowColor='#F97316';ctx.shadowBlur=100*heat;}ctx.fillStyle='#3F2A1D';rr(-150,-180,300,360,24);ctx.fill();ctx.shadowBlur=0;ctx.strokeStyle='#A16207';ctx.lineWidth=6;ctx.stroke();ctx.fillStyle='#1C1917';for(let k=0;k<5;k++){rr(-100,-155+k*17,200,8,4);ctx.fill();}ctx.fillStyle='#E7E5E4';ctx.beginPath();ctx.arc(0,50,92,0,7);ctx.fill();for(let k=0;k<6;k++){const a=Math.PI*(.75+k*.3);txt(k,Math.cos(a)*72,50+Math.sin(a)*72,28,C.navy);}ctx.save();ctx.translate(0,50);ctx.rotate(Math.PI*(.75+sp*.3));ctx.fillStyle='#1C1917';ctx.beginPath();ctx.arc(0,0,46,0,7);ctx.fill();ctx.fillStyle=C.red;ctx.fillRect(8,-6,38,12);ctx.restore();ctx.restore();}
function regNew(x,y,s,sp=1,glow=0){ctx.save();ctx.translate(x,y);ctx.scale(s,s);if(glow){ctx.shadowColor='#4ADE80';ctx.shadowBlur=70*glow;}ctx.fillStyle='#fff';rr(-90,-110,180,220,20);ctx.fill();ctx.shadowBlur=0;ctx.strokeStyle='#CBD5E1';ctx.lineWidth=5;ctx.stroke();ctx.save();ctx.rotate(Math.PI*(.75+sp*.3));ctx.fillStyle='#E2E8F0';ctx.beginPath();ctx.arc(0,0,56,0,7);ctx.fill();ctx.strokeStyle='#94A3B8';ctx.stroke();ctx.fillStyle=G;ctx.fillRect(16,-6,38,12);ctx.restore();ctx.restore();}
function heatW(x,y,t,n=4,w=220,a=1){ctx.save();ctx.strokeStyle='#F97316';ctx.lineWidth=12;ctx.lineCap='round';for(let k=0;k<n;k++){const p=(t*.7+k/n)%1;ctx.globalAlpha=(1-p)*a;const X=x+(k-(n-1)/2)*w/n;ctx.beginPath();for(let i=0;i<=10;i++)ctx.lineTo(X+Math.sin(i*.9+t*4)*13,y-p*110-i*9);ctx.stroke();}ctx.restore();}
function meter(x,y,s,v,t,col='#4ADE80'){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle='#1E293B';ctx.shadowColor='rgba(0,0,0,.35)';ctx.shadowBlur=30;rr(-250,-140,500,280,34);ctx.fill();ctx.shadowBlur=0;ctx.fillStyle='#052E16';rr(-215,-108,430,160,16);ctx.fill();txt(v,0,-26,130,col);txt('WATTS',0,94,50,'#CBD5E1');ctx.restore();}
function bar(x,base,w,h,col,lab,v,p,sub){const hh=h*eOut(p);ctx.fillStyle=col;rr(x-w/2,base-hh,w,Math.max(hh,2),Math.min(16,hh/2));ctx.fill();if(p>.05){bigText(x,base-hh-62,v,92,col,{stroke:'#fff'});}txt(lab,x,base+38,40,C.navy);if(sub)txt(sub,x,base+82,32,'#475569');}
function buildScenes(){A={};
  A.slow0=aw('slow',0);A.cous0=aw('cousin',0);A.wrong0=aw('wrong.',0);
  A.point1=aw('point.',1);A.reg1=aw('regulator,',1);A.warm1=aw('warm?',1);
  A.res2=aw('resistor.',2);A.slow2=aw('slowed',2);A.heat2=aw('heat.',2);
  A.story3=aw('story',3);A.fast3=aw('fast',3);A.same3=aw('same',3);
  A.ker4=aw("Kerala's",4);A.meas4=aw('measured',4);A.full4=aw('full',4);A.sev4=aw('watts.',4);
  A.old5=aw('Old',5);A.fifty5=aw('Fifty',5);A.saved5=aw('saved',5);
  A.mod6=aw('modern',6);A.tw6=aw('watts.',6);A.same6=aw('same',6);
  A.burn7=aw('burn',7);A.less7=aw('less',7);
  A.twist=aw('twist.',8);A.waste8=aw('waste',8);A.motor8=aw('motor',8);
  A.new9=aw('new',9);A.full9=aw('full',9);A.thirty9=aw('thirty',9);
  A.right10=aw('right.',10);A.down10=aw('down,',10);A.off10=aw('off',10);A.send10=aw('send',10);
  buildFromLines([sHook,sBox,sRes,sStory,sKerala,sOld,sModern,sGate,sTwist,sNew,sPayoff],[0,1,0,0,0,0,0,0,1,0,1]);}
function sHook(t,a,b){bgStudio('#FEF3C7','#FCD34D');fan(540,640,1.25,t*(t<A.slow0?14:5),{blur:t<A.slow0+.4?1:0});ctx.fillStyle='#B45309';ctx.fillRect(0,1410,W,H);
  person(270,1420,2.7,'#F8FAFC',{grey:1,stache:1,legs:'#A8A29E',arms:.35+.1*Math.sin(t*6)});person(810,1420,2.7,'#7C3AED',{arms:t>A.cous0?.55+.1*Math.sin(t*7):0,legs:'#1E293B'});
  inAt(t,.12,p=>scaled(270,840,p,()=>bubble(0,0,440,120,'SLOW = SAVE',{size:66,fg:G})));inAt(t,A.cous0-.1,p=>scaled(810,840,p,()=>bubble(0,0,440,120,'NO DIFFERENCE',{size:58,fg:RED,tail:-1})));
  inAt(t,A.wrong0-.5,p=>scaled(540,1200,p,()=>{ctx.rotate(-.05);label(0,0,'ONE IS WRONG',{size:104,col:RED,fg:'#fff'});}));
  headline(t,'PAPA VS COUSIN',.02,{y:270,size:122,col:C.navy,fg:C.gold});}
function sBox(t,a,b){bgStudio('#FFEDD5','#FDBA74');const h=clamp(prog(t,A.warm1-.6,.6));scaled(285,820,pop(t,a+.25),()=>{regBox(0,0,1.25,h,2);});if(h>0)heatW(285,585,t,3,300,h);
  photoHost(t,{x:810,y:800,sc:1.0,enter:a,poses:[[a,'explain'],[A.reg1-.4,'point']],exprs:[[a,'smirk'],[A.reg1-.3,'happy'],[A.warm1-.3,'surprised']]});
  inAt(t,A.warm1-.25,p=>scaled(285,1130,p,()=>label(0,0,'IT GOT WARM',{size:72,col:C.orange,fg:'#fff'})));
  headline(t,'REMEMBER THIS BOX?',a+.05,{y:280,col:C.navy,fg:'#fff',size:98});}
function sRes(t,a,b){bgDark();const q=clamp(prog(t,A.slow2-.2,.6)),h=clamp(prog(t,A.heat2-.9,.6));fan(800,690,.72,t*lerp(12,3,q),{col:'#D6A56B',hub:'#CBD5E1'});path([[0,1080],[1000,1080],[1000,560],[800,560]],16,'#475569');
  const z=pop(t,a+.15);scaled(430,1080,z,()=>{if(h){ctx.shadowColor='#F97316';ctx.shadowBlur=110*h;}ctx.fillStyle='#57534E';rr(-210,-85,420,170,40);ctx.fill();ctx.shadowBlur=0;ctx.strokeStyle=h?`rgb(255,${190-90*h},60)`:'#D6D3D1';ctx.lineWidth=20;ctx.lineJoin='round';ctx.beginPath();for(let i=0;i<=12;i++)ctx.lineTo(-180+i*30,i===0||i===12?0:(i%2?-55:55));ctx.stroke();});
  if(h)heatW(430,970,t,6,420,h);for(let k=0;k<4;k++){const p=(t*.8+k/4)%1;bolt(p*220,1080,1.0,C.gold,1-p*.3);}for(let k=0;k<2;k++){const p=(t*.4+k/2)%1;bolt(650+p*330,1080,.55,C.gold);}
  inAt(t,A.res2-.2,p=>scaled(430,1250,p,()=>label(0,0,'RESISTOR',{size:76,col:C.gold,fg:C.navy})));
  inAt(t,A.heat2-.4,p=>scaled(300,690,p,()=>label(0,0,'WASTED AS HEAT',{size:60,col:C.orange,fg:'#fff'})));
  inAt(t,A.slow2,p=>scaled(810,900,p,()=>label(0,0,'SLOW',{size:54,col:C.blue,fg:'#fff'})));
  headline(t,'INSIDE THE BOX',a+.05,{y:290,col:C.orange,fg:'#fff',size:120});}
function sStory(t,a,b){bgStudio('#E0F2FE','#BAE6FD');const P=[[200,1390,'#F59E0B'],[420,1390,'#DB2777'],[650,1390,G],[880,1390,'#7C3AED']];P.forEach(([x,y,c],i)=>person(x,y,1.55,c,{arms:Math.sin(t*6+i*2)*.3+.3,grey:i===0}));
  const B=[[230,1020],[470,900],[700,1020],[880,890]];B.forEach(([x,y],i)=>inAt(t,A.story3-.2+i*.28,p=>scaled(x,y,p*.98,()=>bubble(0,0,220,100,['SAME!','REALLY?','YES!','SAME!'][i],{size:46,fg:C.navy,tail:i%2?-1:1}))));
  inAt(t,A.fast3-1.0,p=>{fan(300,580,.42*p,t*3,{rod:0});fan(780,580,.42*p,t*15,{rod:0,blur:1});});
  inAt(t,A.fast3-.6,p=>scaled(540,580,p,()=>txt('=',0,0,170,RED)));
  inAt(t,A.same3-.15,p=>scaled(540,745,p,()=>label(0,0,'SAME BILL?',{size:92,col:RED,fg:'#fff'})));
  headline(t,'AND THE STORY SPREAD',a+.05,{y:300,col:C.blue,fg:'#fff',size:96});}
function sKerala(t,a,b){bgStudio('#DCFCE7','#86EFAC');fan(540,700,1.2,t*15,{blur:1});const v=lerp(0,73.5,eOut(clamp(prog(t,A.full4-.2,A.sev4-A.full4))));
  inAt(t,A.meas4-.3,p=>meter(540,1130,1.15*Math.min(p,1.05),v.toFixed(1),t));path([[540,760],[540,960]],8,'#475569');
  inAt(t,A.full4-.2,p=>scaled(830,870,p,()=>label(0,0,'SPEED 5',{size:62,col:C.navy,fg:C.gold})));
  inAt(t,A.ker4,p=>scaled(250,870,p,()=>label(0,0,'KERALA',{size:62,col:G,fg:'#fff'})));
  note(540,1360,'Energy Management Centre, Kerala: one 1400 mm fan, tested at each speed',{size:27});
  headline(t,'THEN THEY MEASURED IT',a+.05,{y:300,col:G,fg:'#fff',size:94});}
function sOld(t,a,b){bgStudio('#FEF3C7','#FDE68A');ctx.fillStyle='#A16207';ctx.fillRect(100,1290,880,10);bar(320,1290,250,520,RED,'FULL SPEED','73.5 W',clamp(prog(t,a,.5)));bar(740,1290,250,354,C.orange,'OLD BOX','50 W',clamp(prog(t,A.fifty5-.25,.5)),'speed 1');
  inAt(t,A.old5,p=>regBox(740,610,.6*p,.4,1));fan(320,520,.42,t*15,{blur:1,rod:0});
  inAt(t,A.saved5-.2,p=>{scaled(530,1010,p,()=>{ctx.rotate(-.06);label(0,0,'SAVED 32%',{size:80,col:G,fg:'#fff'});});});
  headline(t,'OLD BOX, SPEED 1',a+.05,{y:300,col:C.orange,fg:'#fff',size:112});}
function sModern(t,a,b){bgStudio('#DBEAFE','#BFDBFE');ctx.fillStyle='#1E3A8A';ctx.fillRect(60,1290,960,10);bar(210,1290,210,520,RED,'FULL SPEED','73.5 W',1);bar(530,1290,210,354,C.orange,'OLD BOX','50 W',1,'speed 1');bar(850,1290,210,201,G,'MODERN','28.4 W',clamp(prog(t,A.tw6-.7,.5)),'speed 1');
  inAt(t,A.mod6-.2,p=>regNew(850,680,1.15*p,1,clamp(prog(t,A.tw6-.3,.4))));regBox(530,660,.5,.4,1);
  inAt(t,A.same6-.2,p=>{fan(530,500,.24*p,t*4,{rod:0});fan(850,500,.24*p,t*4,{rod:0});scaled(690,500,p,()=>txt('=',0,0,80,C.navy));});
  inAt(t,A.tw6-.1,p=>{if(t>A.tw6-.1)sparkle(850,1000,prog(t,A.tw6-.1,.8),C.gold,14,220);});
  headline(t,'SAME SPEED, LESS POWER',a+.05,{y:300,col:G,fg:'#fff',size:92});}
function sGate(t,a,b){bgDark();ctx.save();ctx.translate(0,55);const L=clamp(prog(t,A.less7-.5,.5));txt('OLD: TAKES IT, BURNS IT',540,497,54,C.orange);ctx.fillStyle='#334155';rr(60,560,960,190,40);ctx.fill();ctx.fillStyle='#F97316';rr(430,575,200,160,24);ctx.fill();for(let k=0;k<9;k++){const p=(t*.7+k/9)%1;if(p<.45)bolt(90+p*850,612+(k%3)*42,.6,C.gold);else if(k%3===0)bolt(90+p*900,655,.6,C.gold);}heatW(530,860,t,4,200);
  cross(930,560,50,prog(t,A.burn7-.1,.4));
  txt('NEW: LETS LESS IN',540,900,60,'#4ADE80');ctx.fillStyle='#334155';rr(60,970,960,190,40);ctx.fill();for(let k=0;k<4;k++){const p=(t*.5+k/4)%1;bolt(90+p*900,1065,.6,C.gold);}ctx.fillStyle='#E2E8F0';ctx.fillRect(190,970,36,lerp(20,66,L));ctx.fillRect(190,1160-lerp(20,66,L),36,lerp(20,66,L));tick(930,970,50,prog(t,A.less7,.4));
  inAt(t,A.less7-.1,p=>scaled(540,1280,p,()=>label(0,0,'NOTHING TO BURN OFF',{size:70,col:G,fg:'#fff'})));note(540,1375,'Simplified. Electronic regulators still lose a little.',{size:27,col:'rgba(255,255,255,.75)'});ctx.restore();
  headline(t,'HOW?',a+.05,{y:290,col:C.blue,fg:'#fff',size:130});}
function sTwist(t,a,b){studio(t,{zoom:1.05,dim:.3});const g=clamp(prog(t,A.motor8-.5,.5));fan(300,800,.78,t*8,{glow:g,col:'#D6A56B'});if(g)heatW(300,730,t,4,200,g);
  photoHost(t,{x:820,y:800,sc:1.0,enter:a,poses:[[a,'point'],[A.waste8-.2,'explain']],exprs:[[a,'suspicious'],[A.motor8-.3,'surprised']]});
  inAt(t,A.motor8-.2,p=>scaled(290,1050,p,()=>label(0,0,'THE OLD MOTOR',{size:66,col:C.orange,fg:'#fff'})));
  headline(t,'THE TWIST',a+.05,{y:280,col:RED,fg:'#fff',size:120});}
function sNew(t,a,b){bgStudio('#DCFCE7','#A7F3D0');fan(290,640,.68,t*15,{blur:1});fan(790,640,.68,t*15,{blur:1,col:'#0F766E',hub:'#E2E8F0'});label(290,800,'OLD FAN',{size:52,col:'#78350F',fg:'#fff'});inAt(t,A.new9-.1,p=>{scaled(790,800,p,()=>label(0,0,'NEW BLDC',{size:52,col:'#0F766E',fg:'#fff'}));});
  for(let k=0;k<5;k++){const p=pop(t,A.new9+.1+k*.1);if(p>0)scaled(650+k*70,890,p,()=>{ctx.fillStyle=C.gold;ctx.beginPath();for(let i=0;i<10;i++){const r=i%2?13:30,a2=-Math.PI/2+i*Math.PI/5;ctx.lineTo(Math.cos(a2)*r,Math.sin(a2)*r);}ctx.closePath();ctx.fill();});}
  meter(290,1080,.8,'74',t,'#F87171');inAt(t,A.thirty9-.2,p=>meter(790,1080,.8*Math.min(p,1.05),'~30',t));
  inAt(t,A.thirty9+.3,p=>scaled(540,1290,p,()=>label(0,0,'LESS THAN HALF',{size:84,col:G,fg:'#fff'})));note(540,1395,'5 star BLDC fans: about 28-35 W at full speed',{size:28});
  headline(t,'BOTH AT FULL SPEED',a+.05,{y:300,col:'#0F766E',fg:'#fff',size:104});}
function sPayoff(t,a,b){bgStudio('#FEF3C7','#FCD34D');photoHost(t,{x:810,y:800,sc:1.0,enter:a,poses:[[a,'fist'],[A.down10-.4,'explain'],[A.send10-.2,'point']],exprs:[[a,'excited'],[A.down10-.3,'happy'],[A.send10-.2,'smirk']]});
  person(270,860,1.7,'#F8FAFC',{grey:1,stache:1,legs:'#A8A29E',arms:.9+.15*Math.sin(t*9)});
  if(t>A.right10-.2){scaled(270,540,pop(t,A.right10-.2),()=>{ctx.fillStyle=C.gold;ctx.strokeStyle='#B45309';ctx.lineWidth=6;ctx.beginPath();[[-60,34],[-66,-30],[-30,4],[0,-44],[30,4],[66,-30],[60,34]].forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fill();ctx.stroke();});}
  [['1. SLOW IT DOWN',A.down10-.3,C.navy],['2. SWITCH IT OFF',A.off10-.2,C.navy],['SEND TO COUSIN',A.send10-.1,G]].forEach(([s,s0,c],i)=>inAt(t,s0,p=>scaled(280,950+i*130,p,()=>label(0,0,s,{size:58,col:c,fg:'#fff'}))));
  headline(t,'PAPA WAS RIGHT',a+.05,{y:280,col:G,fg:'#fff',size:120});}
