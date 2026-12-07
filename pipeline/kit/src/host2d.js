// 2D rigged host + 2D studio. Uses globals from index.html: ctx, W, H, WORDS, clamp, lerp, eIO, eOut, prog, rr, rand.
const HC={skin:'#B06B43',skinD:'#8E5232',skinL:'#C98157',hair:'#1D1411',hairL:'#33241E',hood:'#A3A5AD',hoodD:'#82848D',hoodL:'#BDBFC6',
  pants:'#2F2C35',stripe:'#FF7A1A',white:'#FFFFFF',iris:'#3A2216',mouth:'#4A1712',tongue:'#D9655B',teeth:'#FFF8F0',brow:'#1D1411',outline:'#2A1A14'};

// ---------- lip sync ----------
function visemeAt(t){ // returns {open,wide,round}
  for(const w of WORDS){if(t>=w[1]-0.02&&t<=w[2]+0.02){const txt=w[0].toLowerCase().replace(/[^a-z0-9]/g,'')||'a';
    const p=clamp((t-w[1])/Math.max(0.05,w[2]-w[1]));const c=txt[Math.min(txt.length-1,Math.floor(p*txt.length))];
    const env=Math.sin(Math.PI*clamp(p*1.05));
    if(/[0-9]/.test(c))return {open:.55*env+.15,wide:.4,round:.2};
    if('a'.includes(c))return {open:.85*env+.1,wide:.55,round:0};
    if('eiy'.includes(c))return {open:.45*env+.1,wide:.95,round:0};
    if('ou'.includes(c))return {open:.55*env+.1,wide:.1,round:1};
    if('wq'.includes(c))return {open:.25,wide:0,round:1};
    if('mbp'.includes(c))return {open:0,wide:.5,round:0};
    if('fv'.includes(c))return {open:.12,wide:.6,round:0,teeth:1};
    if('lnrdtsz'.includes(c))return {open:.3*env+.1,wide:.6,round:0};
    return {open:.35*env+.08,wide:.5,round:.1};}}
  return {open:0,wide:.4,round:0};}
function mouthAt(t){const a=visemeAt(t),b=visemeAt(t-0.035),c=visemeAt(t+0.03);
  return {open:(a.open*2+b.open+c.open)/4,wide:(a.wide*2+b.wide+c.wide)/4,round:(a.round*2+b.round+c.round)/4,teeth:a.teeth||0};}
function speaking(t){return WORDS.some(w=>t>=w[1]-0.05&&t<=w[2]+0.1);}

// ---------- expressions ----------
const EXPR={
  happy:{brow:.15,browTilt:0,eye:1,smile:.8,look:[0,0]},
  smirk:{brow:.25,browTilt:.25,eye:.9,smile:.6,look:[.3,0],asym:.5},
  surprised:{brow:.9,browTilt:0,eye:1.3,smile:.1,look:[0,0]},
  suspicious:{brow:-.1,browTilt:.6,eye:.75,smile:.2,look:[-.6,-.2],asym:.4},
  worried:{brow:.55,browTilt:-.7,eye:1.05,smile:-.6,look:[0,.2]},
  shock:{brow:1,browTilt:-.2,eye:1.4,smile:-.3,look:[0,0]},
  excited:{brow:.6,browTilt:0,eye:1.15,smile:1,look:[0,0]},
  serious:{brow:-.25,browTilt:.15,eye:.95,smile:0,look:[0,0]}};
function mixExpr(a,b,p){const o={};for(const k of ['brow','browTilt','eye','smile']){o[k]=lerp(a[k],b[k],p);}o.asym=lerp(a.asym||0,b.asym||0,p);o.look=[lerp(a.look[0],b.look[0],p),lerp(a.look[1],b.look[1],p)];return o;}
// timeline: [[time,name],...] -> blended expression
function exprAt(t,tl){let cur=EXPR[tl[0][1]];for(let i=1;i<tl.length;i++){if(t>=tl[i][0]){cur=mixExpr(cur,EXPR[tl[i][1]],eIO(prog(t,tl[i][0],.25)));}}return cur;}

// ---------- poses (arm angles, degrees; th = upper arm from straight down, outward +; el = elbow bend) ----------
const POSES={
  idle:{L:[10,-6],R:[10,-6],lean:0},
  explain:{L:[24,-105],R:[24,-105],lean:0},
  explainWide:{L:[30,95],R:[28,98],lean:0},
  point:{L:[150,-8],R:[10,-8],lean:-.04},       // character's right arm = screen-left (L)
  holdKey:{L:[18,-110],R:[22,-100],lean:0},
  shock:{L:[100,70],R:[100,70],lean:0},
  shrug:{L:[28,110],R:[28,110],lean:0},
  fist:{L:[18,-100],R:[60,95],lean:.02}};
function mixPose(a,b,p){return {L:[lerp(a.L[0],b.L[0],p),lerp(a.L[1],b.L[1],p)],R:[lerp(a.R[0],b.R[0],p),lerp(a.R[1],b.R[1],p)],lean:lerp(a.lean,b.lean,p)};}
function poseAt(t,tl){let cur=POSES[tl[0][1]];for(let i=1;i<tl.length;i++){if(t>=tl[i][0])cur=mixPose(cur,POSES[tl[i][1]],eBack2(prog(t,tl[i][0],.4)));}return cur;}
function eBack2(t){t=clamp(t);const c1=1.2,c3=c1+1;return 1+c3*Math.pow(t-1,3)+c1*Math.pow(t-1,2);}
function talkE(t){let e=0;for(const w of WORDS){const d=t-w[1];if(d>-0.05&&d<0.4)e+=Math.exp(-Math.pow((d-0.08)/0.1,2));}return Math.min(1.2,e);}

// ---------- drawing helpers ----------
function limb(x0,y0,x1,y1,w,col,cap=true){ctx.save();ctx.strokeStyle=col;ctx.lineWidth=w;ctx.lineCap=cap?'round':'butt';ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();ctx.restore();}
function hand(x,y,ang,pointing,s){ctx.save();ctx.translate(x,y);ctx.rotate(ang);ctx.scale(1.2,1.2);ctx.fillStyle=HC.skin;ctx.strokeStyle=HC.skinD;ctx.lineWidth=3;
  ctx.beginPath();ctx.ellipse(0,14,30,34,0,0,7);ctx.fill();ctx.stroke();
  if(pointing){rr(-8,30,17,62,9);ctx.fill();ctx.stroke();ctx.beginPath();ctx.ellipse(18,22,11,20,-.5,0,7);ctx.fill();}
  else{for(let i=0;i<4;i++){ctx.beginPath();ctx.ellipse(-18+i*12,46,7,14,0,0,7);ctx.fill();}ctx.beginPath();ctx.ellipse(28,16,10,18,-.9,0,7);ctx.fill();}
  ctx.restore();}
function arm(sx,sy,side,th,el,t,pointing){const L1=170,L2=158;const a1=th*Math.PI/180,a2=(th+el)*Math.PI/180;
  const ex=sx+side*Math.sin(a1)*L1,ey=sy+Math.cos(a1)*L1;const hx=ex+side*Math.sin(a2)*L2,hy=ey+Math.cos(a2)*L2;
  // sleeve over upper arm, pushed-up sleeve ends a third down the forearm
  const sx2=ex+side*Math.sin(a2)*L2*.35,sy2=ey+Math.cos(a2)*L2*.35;
  limb(ex,ey,hx,hy,50,HC.skin);limb(ex,ey,hx,hy,50,'rgba(0,0,0,0)');
  limb(sx,sy,ex,ey,74,HC.hoodD);limb(sx,sy,ex,ey,66,HC.hood);limb(ex,ey,sx2,sy2,70,HC.hoodD);limb(ex,ey,sx2,sy2,62,HC.hood);
  limb(sx2-side*Math.sin(a2)*6,sy2-Math.cos(a2)*6,sx2,sy2,66,HC.hoodD,false); // cuff band
  const hang=Math.atan2(hy-ey,hx-ex)-Math.PI/2;hand(hx,hy,hang,pointing);
  return [hx+Math.cos(hang+Math.PI/2)*48,hy+Math.sin(hang+Math.PI/2)*48];}

// ---------- the host ----------
// x,y = hip centre on screen, sc = scale. opts: pose timeline, expr timeline, enter time, look.
function host2d(t,{x=540,y=1480,sc=1.2,poses=[[0,'idle']],exprs=[[0,'happy']],enter=null,talk=true}={}){
  const P=poseAt(t,poses),E=exprAt(t,exprs);const e=talk?talkE(t):0;
  let ox=0,al=1;if(enter!=null){const p=eBack2(prog(t,enter,.5));ox=(1-p)*420;al=clamp(prog(t,enter,.2));}
  const breathe=Math.sin(t*2.3);const bob=-e*9+breathe*3;
  ctx.save();ctx.globalAlpha=al;ctx.translate(x+ox,y);ctx.scale(sc,sc);
  // gesture beat: arms move a little with speech
  const g=e*8+Math.sin(t*1.7)*3;
  const gs=v=>v<0?-1:1;const PL=[P.L[0]+(P.L[0]>90?0:g*.5),P.L[1]+gs(P.L[1])*g],PR=[P.R[0]+(P.R[0]>90?0:g*.4),P.R[1]+gs(P.R[1])*g*.8];
  ctx.rotate(P.lean+Math.sin(t*.8)*.012);
  // shadow
  ctx.save();ctx.fillStyle='rgba(20,0,40,.35)';ctx.beginPath();ctx.ellipse(0,560,230,40,0,0,7);ctx.fill();ctx.restore();
  // legs
  for(const s of [-1,1]){ctx.save();ctx.fillStyle=HC.pants;rr(s*12-(s<0?118:0),-10,118,560,46);ctx.fill();
    ctx.fillStyle=HC.stripe;ctx.fillRect(s<0?-128:122,20,7,500);ctx.restore();}
  ctx.translate(0,bob);
  // torso (hoodie)
  const sw=165+breathe*2;ctx.save();ctx.fillStyle=HC.hood;ctx.strokeStyle=HC.hoodD;ctx.lineWidth=5;
  ctx.beginPath();ctx.moveTo(-sw,-395);ctx.quadraticCurveTo(-sw-18,-160,-150,30);ctx.lineTo(150,30);ctx.quadraticCurveTo(sw+18,-160,sw,-395);ctx.quadraticCurveTo(0,-445,-sw,-395);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle=HC.hoodD;rr(-150,-10,300,44,20);ctx.fill(); // waistband
  ctx.strokeStyle=HC.hoodD;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(-95,-130);ctx.lineTo(95,-130);ctx.lineTo(120,-20);ctx.lineTo(-120,-20);ctx.closePath();ctx.stroke(); // pocket
  // hood collar
  ctx.fillStyle=HC.hoodD;ctx.beginPath();ctx.ellipse(0,-405,105,42,0,0,7);ctx.fill();ctx.fillStyle=HC.hoodL;ctx.beginPath();ctx.ellipse(0,-412,84,28,0,0,7);ctx.fill();
  // drawstrings
  const sway=Math.sin(t*2)*4;ctx.strokeStyle='#E8E8EC';ctx.lineWidth=6;ctx.lineCap='round';for(const s of [-1,1]){ctx.beginPath();ctx.moveTo(s*32,-395);ctx.lineTo(s*36+sway,-285);ctx.stroke();}
  ctx.restore();
  // neck
  ctx.fillStyle=HC.skinD;rr(-38,-480,76,80,20);ctx.fill();
  // head (tilts with speech)
  const tilt=Math.sin(t*1.3)*.035+e*.03*Math.sin(t*7),nod=e*6;
  ctx.save();ctx.translate(0,-470+nod);ctx.rotate(tilt);ctx.scale(1.2,1.2);ctx.translate(0,-120);
  drawHead(t,E);
  ctx.restore();
  // arms on top (screen-left arm L, screen-right arm R)
  const hl=arm(-138,-372,-1,PL[0],PL[1],t,poses.some(p=>p[1]==='point')&&P.L[0]>100);
  const hr=arm(138,-372,1,PR[0],PR[1],t,false);
  ctx.restore();
  const tf=([hx,hy])=>{const c=Math.cos(P.lean),s=Math.sin(P.lean);const X=hx*c-(hy+bob)*s,Y=hx*s+(hy+bob)*c;return [x+ox+X*sc,y+Y*sc];};
  return {handL:tf(hl),handR:tf(hr),hands:[(tf(hl)[0]+tf(hr)[0])/2,(tf(hl)[1]+tf(hr)[1])/2],head:[x+ox,y+(-614)*sc]};}

function drawHead(t,E){
  // ears
  ctx.fillStyle=HC.skin;for(const s of [-1,1]){ctx.beginPath();ctx.ellipse(s*92,10,18,28,0,0,7);ctx.fill();}
  // face
  ctx.fillStyle=HC.skin;ctx.strokeStyle=HC.skinD;ctx.lineWidth=4;ctx.beginPath();
  ctx.moveTo(-90,-40);ctx.quadraticCurveTo(-94,60,-58,100);ctx.quadraticCurveTo(0,140,58,100);ctx.quadraticCurveTo(94,60,90,-40);ctx.quadraticCurveTo(90,-125,0,-128);ctx.quadraticCurveTo(-90,-125,-90,-40);ctx.fill();ctx.stroke();
  // stubble
  ctx.save();ctx.globalAlpha=.18;ctx.fillStyle=HC.hair;ctx.beginPath();ctx.moveTo(-82,40);ctx.quadraticCurveTo(-70,95,-40,110);ctx.quadraticCurveTo(0,135,40,110);ctx.quadraticCurveTo(70,95,82,40);ctx.quadraticCurveTo(0,90,-82,40);ctx.fill();ctx.restore();
  // hair: curly cluster
  ctx.fillStyle=HC.hair;const curls=[[-80,-95,38],[-50,-125,40],[-12,-138,42],[28,-132,42],[62,-115,38],[86,-80,30],[-92,-60,28],[0,-110,46],[-40,-100,36],[42,-100,36],[92,-50,22],[-96,-30,20]];
  curls.forEach(([cx,cy,r],i)=>{const w=Math.sin(t*2+i)*1.5;ctx.beginPath();ctx.arc(cx,cy+w,r,0,7);ctx.fill();});
  ctx.fillStyle=HC.hairL;curls.forEach(([cx,cy,r],i)=>{ctx.beginPath();ctx.arc(cx-r*.3,cy-r*.3+Math.sin(t*2+i)*1.5,r*.35,0,7);ctx.fill();});
  // eyes + blink
  const bl=blink(t);const eo=E.eye*bl;const lx=E.look[0]*7,ly=E.look[1]*5;
  for(const s of [-1,1]){ctx.save();ctx.translate(s*36,-10);
    ctx.fillStyle=HC.white;ctx.beginPath();ctx.ellipse(0,0,21,16*eo+0.5,0,0,7);ctx.fill();
    if(eo>.15){ctx.save();ctx.beginPath();ctx.ellipse(0,0,21,16*eo,0,0,7);ctx.clip();ctx.fillStyle=HC.iris;ctx.beginPath();ctx.arc(lx,ly,12,0,7);ctx.fill();ctx.fillStyle='#000';ctx.beginPath();ctx.arc(lx,ly,6,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(lx+4,ly-4,3.5,0,7);ctx.fill();ctx.restore();}
    ctx.strokeStyle=HC.outline;ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(0,0,21,16*eo+0.5,0,Math.PI,2*Math.PI);ctx.stroke();ctx.restore();}
  // brows
  for(const s of [-1,1]){const raise=E.brow*14+(s>0?(E.asym||0)*8:0);const tilt=E.browTilt*s*.35;ctx.save();ctx.translate(s*38,-44-raise);ctx.rotate(tilt);
    ctx.strokeStyle=HC.brow;ctx.lineWidth=11;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-22,4);ctx.quadraticCurveTo(0,-6,22,2);ctx.stroke();ctx.restore();}
  // nose
  ctx.strokeStyle=HC.skinD;ctx.lineWidth=5;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(4,0);ctx.quadraticCurveTo(14,32,-2,38);ctx.stroke();
  // mouth
  drawMouth(t,E);}
function blink(t){const period=3.1,ph=(t+0.7)%period;const d=0.14;if(ph<d){return Math.abs(Math.cos(ph/d*Math.PI));}if(Math.abs(t-17.0)<0.07)return .1;return 1;}
function drawMouth(t,E){const M=mouthAt(t);const sm=E.smile;ctx.save();ctx.translate(0,68);
  const w=lerp(22,46,M.wide)*lerp(1,.6,M.round)+sm*6,h=M.open*44;
  if(h<4){ // closed: smile line
    ctx.strokeStyle=HC.mouth;ctx.lineWidth=6;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-w,-sm*6+(E.asym||0)*-4);ctx.quadraticCurveTo(0,sm*16,w,-sm*8);ctx.stroke();}
  else{ctx.fillStyle=HC.mouth;ctx.beginPath();ctx.moveTo(-w,-sm*5);ctx.quadraticCurveTo(0,-sm*3-4,w,-sm*5);ctx.quadraticCurveTo(w*.8,h+sm*4,0,h+sm*6);ctx.quadraticCurveTo(-w*.8,h+sm*4,-w,-sm*5);ctx.fill();
    ctx.save();ctx.clip();ctx.fillStyle=HC.teeth;ctx.fillRect(-w,-12,w*2,12+Math.min(10,h*.3)*(M.teeth?1.8:1));ctx.fillStyle=HC.tongue;ctx.beginPath();ctx.ellipse(0,h+6,w*.6,h*.4,0,0,7);ctx.fill();ctx.restore();}
  ctx.restore();}

// ---------- 2D studio background (original, flat vector) ----------
function studio2d(t,{zoom=1.04,dim=0,px=0}={}){const z=zoom+0.015*Math.sin(t*.3);ctx.save();ctx.translate(W/2+px,H/2);ctx.scale(z,z);ctx.translate(-W/2,-H/2);
  // wall
  let g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#5B3FA8');g.addColorStop(.6,'#7B55D6');g.addColorStop(1,'#3B2470');ctx.fillStyle=g;ctx.fillRect(-60,-60,W+120,H+120);
  g=ctx.createRadialGradient(640,1050,50,640,1050,700);g.addColorStop(0,'rgba(120,200,255,.45)');g.addColorStop(1,'rgba(120,200,255,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  // LED tube right
  ctx.save();ctx.shadowColor='#C9A8FF';ctx.shadowBlur=60;ctx.fillStyle='#F2E8FF';rr(1000,640,22,560,11);ctx.fill();ctx.restore();
  // posters
  ctx.fillStyle='#17142A';rr(660,260,190,290,10);ctx.fill();ctx.font='58px Anton';ctx.textAlign='center';ctx.fillStyle='#E8E4F0';ctx.fillText('BUILD',755,355);ctx.fillStyle=C.orange;ctx.fillText('LEARN',755,425);ctx.fillStyle='#E8E4F0';ctx.fillText('GROW',755,495);
  ctx.fillStyle='#17142A';rr(880,420,130,170,10);ctx.fill();ctx.strokeStyle='#E8E4F0';ctx.lineWidth=8;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(918,480);ctx.lineTo(900,505);ctx.lineTo(918,530);ctx.moveTo(972,480);ctx.lineTo(990,505);ctx.lineTo(972,530);ctx.moveTo(955,470);ctx.lineTo(935,540);ctx.stroke();
  // shelf left with warm glow
  g=ctx.createRadialGradient(120,700,20,120,700,420);g.addColorStop(0,'rgba(255,190,90,.65)');g.addColorStop(1,'rgba(255,190,90,0)');ctx.fillStyle=g;ctx.fillRect(0,250,600,900);
  ctx.fillStyle='#1B1530';[[260],[560],[860],[1120]].forEach(([y])=>{ctx.fillRect(0,y,420,16);});ctx.fillRect(404,200,16,940);
  // shelf items (generic): lamp orb, plants, gamepad, books
  ctx.save();ctx.shadowColor='#FFD27A';ctx.shadowBlur=50;ctx.fillStyle='#FFE3A3';ctx.beginPath();ctx.arc(80,800,62,0,7);ctx.fill();ctx.restore();ctx.fillStyle='#1B1530';ctx.fillRect(45,850,70,12);
  const plant=(x,y,s)=>{ctx.fillStyle='#F1EEF6';rr(x-28*s,y-40*s,56*s,46*s,8*s);ctx.fill();ctx.fillStyle='#3E9B5B';for(let i=0;i<7;i++){ctx.beginPath();ctx.ellipse(x+Math.cos(i)*24*s,y-58*s-Math.sin(i*1.7)*18*s,20*s,11*s,i,0,7);ctx.fill();}};
  plant(320,555,1.1);plant(300,855,1);plant(60,255,1.2);
  ctx.fillStyle='#E7E3EE';rr(30,1050,120,62,26);ctx.fill();ctx.fillStyle='#1B1530';ctx.beginPath();ctx.arc(62,1078,10,0,7);ctx.arc(118,1078,10,0,7);ctx.fill();
  ['#E05A5A','#F2B84B','#4FA3E0','#8F6BE8'].forEach((c,i)=>{ctx.fillStyle=c;ctx.fillRect(70+i*34,460,28,98);});
  // trailing vine
  ctx.strokeStyle='#3E9B5B';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(360,560);ctx.quadraticCurveTo(400,700,370,820);ctx.stroke();for(let i=0;i<8;i++){ctx.fillStyle='#4CAF68';ctx.beginPath();ctx.ellipse(370+Math.sin(i)*20,590+i*30,12,7,i,0,7);ctx.fill();}
  // monitor
  ctx.fillStyle='#111020';rr(470,760,500,300,16);ctx.fill();g=ctx.createLinearGradient(0,780,0,1040);g.addColorStop(0,'#3A2B8C');g.addColorStop(.55,'#E46AB8');g.addColorStop(1,'#2A1E5C');ctx.fillStyle=g;rr(486,776,468,268,8);ctx.fill();
  ctx.fillStyle='#1C1640';ctx.beginPath();ctx.moveTo(486,1044);for(let i=0;i<=12;i++){ctx.lineTo(486+i*39,980-((i*37)%60));}ctx.lineTo(954,1044);ctx.fill();
  ctx.fillStyle='#111020';ctx.fillRect(705,1060,30,70);rr(650,1125,140,14,7);ctx.fill();
  // desk
  ctx.fillStyle='#8A5A3B';ctx.fillRect(250,1135,900,36);ctx.fillStyle='#5E3C28';ctx.fillRect(250,1171,900,22);ctx.fillStyle='#E9E5EF';ctx.fillRect(280,1193,150,330);
  // keyboard glow
  ctx.save();ctx.shadowColor='#7FD4FF';ctx.shadowBlur=30;ctx.fillStyle='#22203A';rr(560,1108,300,26,8);ctx.fill();ctx.restore();
  ctx.restore();
  if(dim){ctx.fillStyle=`rgba(8,4,24,${dim})`;ctx.fillRect(0,0,W,H);}
  // soft focus feel: light vignette
  const v=ctx.createRadialGradient(W/2,H*.45,300,W/2,H*.5,1200);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(10,0,30,.45)');ctx.fillStyle=v;ctx.fillRect(0,0,W,H);}
