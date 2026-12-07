// Realistic host puppet: the approved host's keyed stills, animated in code.
// Face layer is cut out per frame, made upright, then: jaw warp (lip-sync), brow warp (expressions), eyelids (blinks/squint),
// and drawn back with head tilt/nod. Uses mouthAt/exprAt/talkE from host2d.js and globals from index.html.
const PH={
  explain:{img:'host_explain.png',fc:[412,200],sl:-11.3,neck:[410,335],L:247,g:7,mx:407,mw:36,chin:303,
    eyes:[[367,182],[437,177]],brows:[[367,157],[440,151]],hands:[336,620],headR:[125,160]},
  point:{img:'host_point.png',fc:[505,235],sl:-15,neck:[505,355],L:261,g:0,mx:507,mw:38,chin:315,
    eyes:[[472,201],[540,201]],brows:[[472,185],[540,185]],hands:[45,175],headR:[125,165]}};
const CW=360,CH=420;
function mkC(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c;}
function phInit(){
  for(const k in PH){const P=PH[k],im=IM[P.img];
    // upright -> canvas coords: u - fc + (CW/2,CH/2)
    P.off=[CW/2-P.fc[0],CH/2-P.fc[1]];
    // head mask (upright space), feathered
    const m=mkC(CW,CH),mc=m.getContext('2d');mc.filter='blur(10px)';mc.fillStyle='#000';mc.beginPath();
    mc.ellipse(CW/2,CH/2-18,P.headR[0],P.headR[1],0,0,7);mc.fill();mc.fillRect(CW/2-75,CH/2+60,150,95);P.mask=m;
    // jaw mask
    const j=mkC(CW,CH),jc=j.getContext('2d');jc.filter='blur(9px)';jc.fillStyle='#000';jc.beginPath();
    jc.ellipse(P.mx+P.off[0],(P.L+P.chin)/2+P.off[1]+14,P.mw*2.05,(P.chin-P.L)/2+42,0,0,7);jc.fill();P.jmask=j;
    // brow masks
    P.bmask=P.brows.map(([x,y],i)=>{const b=mkC(CW,CH),bc=b.getContext('2d');bc.filter='blur(6px)';bc.fillStyle='#000';bc.beginPath();bc.ellipse(x+P.off[0]+(i?-4:4),y+P.off[1]-4,24,18,0,0,7);bc.fill();return b;});
    // skin tone for eyelids: sample around the eyes in the upright face
    const u=mkC(CW,CH);uprightFace(u.getContext('2d'),P,im);const d=u.getContext('2d');
    let r=0,g=0,b=0,n=0;for(const [x,y] of P.eyes){for(const dy of [-13,12]){const px=d.getImageData(x+P.off[0]-3,y+P.off[1]+dy-2,6,4).data;for(let i=0;i<px.length;i+=4){r+=px[i];g+=px[i+1];b+=px[i+2];n++;}}}
    P.skin=`rgb(${r/n|0},${g/n|0},${b/n|0})`;P.skinD=`rgb(${r/n*.72|0},${g/n*.66|0},${b/n*.62|0})`;
    P.c1=mkC(CW,CH);P.c2=mkC(CW,CH);P.c3=mkC(CW,CH);}}
function uprightFace(c,P,im){c.save();c.clearRect(0,0,CW,CH);c.translate(CW/2,CH/2);c.rotate(-P.sl*Math.PI/180);c.translate(-P.fc[0],-P.fc[1]);c.drawImage(im,0,0);c.restore();}
// draw rows [y0,y1) of src (canvas space) shifted by d(y) into c
function strips(c,src,y0,y1,dfn){for(let y=y0;y<y1;y+=2){const d=dfn(y);c.drawImage(src,0,y,CW,3,0,y+d,CW,3);}}
function buildFace(t,P,im,E,M){const o=P.off;
  const c1=P.c1.getContext('2d');uprightFace(c1,P,im);
  const c2=P.c2.getContext('2d');c2.clearRect(0,0,CW,CH);c2.drawImage(P.c1,0,0);
  // ---- jaw / lip-sync ----
  const J=P.g>0?lerp(-P.g,14,M.open):M.open*16; // offset of lower lip + chin
  const L=P.L+o[1],Ls=L+P.g,ch=P.chin+o[1],mx=P.mx+o[0];
    const bump=x=>{const u=Math.abs(x-mx)/(P.mw*1.08);return u>=1?0:Math.pow(Math.cos(u*Math.PI/2),1.3);};
  const soft=x=>{const u=Math.abs(x-mx)/(P.mw*2.2);return u>=1?0:Math.cos(u*Math.PI/2);};
  const dfn=(x,y)=>{const wy=y<=ch?1:Math.max(0,1-(y-ch)/46);if(J<0)return J*wy*soft(x)*1.1;
    const k=clamp((y-Ls)/Math.max(1,ch-Ls));return J*wy*lerp(bump(x),.8*soft(x),Math.pow(k,.7));};
  if(J>0.8){const w=P.mw*lerp(.92,1.02,M.wide)*(1-.2*M.round);
    c2.save();c2.filter='blur(0.7px)';c2.beginPath();const N=16;
    for(let i=0;i<=N;i++){const x=mx-w+2*w*i/N;const y=L-J*.1*bump(x);i?c2.lineTo(x,y):c2.moveTo(x,y);}
    for(let i=N;i>=0;i--){const x=mx-w+2*w*i/N;const b=Math.pow(Math.cos(Math.abs(x-mx)/w*Math.PI/2),.6)||0;c2.lineTo(x,L+(Ls+dfn(x,Ls)+1.5-L)*b);}
    c2.closePath();const gg=c2.createLinearGradient(0,L,0,Ls+J);gg.addColorStop(0,'#1E0807');gg.addColorStop(1,'#3A1210');c2.fillStyle=gg;c2.fill();c2.clip();
    c2.fillStyle='rgba(228,214,200,.85)';for(let i=0;i<=N;i++){const x=mx-w*.75+1.5*w*i/N;c2.fillRect(x,L-J*.12*bump(x)-1,1.5*w/N+.6,Math.min(5,J*.35)*bump(x)+1);} // upper teeth
    c2.fillStyle='rgba(170,70,70,.5)';c2.beginPath();c2.ellipse(mx,Ls+J+3,w*.5,J*.45,0,0,7);c2.fill();
    c2.restore();}
  const c3=P.c3.getContext('2d');c3.clearRect(0,0,CW,CH);
  const x0=Math.floor(mx-P.mw*2.3),x1=Math.ceil(mx+P.mw*2.3);
  for(let y=Ls;y<ch+46;y+=2)for(let x=x0;x<x1;x+=4){const d=dfn(x+2,y);c3.drawImage(P.c1,x,y,5,3,x,y+d,5,3);}
  c3.globalCompositeOperation='destination-in';c3.drawImage(P.jmask,0,0);c3.globalCompositeOperation='source-over';
  c2.drawImage(P.c3,0,0);
  // ---- brows ----
  P.brows.forEach(([bx,by],i)=>{const s=i?1:-1;const raise=(E.brow||0)*6+(s>0?(E.asym||0)*3:0)+(E.browTilt||0)*-1.5;if(Math.abs(raise)<.3||window.NOBROW)return;
    const Y=by+o[1],ey=P.eyes[i][1]+o[1]-7,top=Y-30;
    c3.clearRect(0,0,CW,CH);strips(c3,P.c1,top,ey,y=>-raise*(y<Y?(y-top)/(Y-top):(ey-y)/(ey-Y)));
    // keep the eye itself untouched: draw only above the eye
    c3.globalCompositeOperation='destination-in';c3.drawImage(P.bmask[i],0,0);c3.globalCompositeOperation='source-over';c2.drawImage(P.c3,0,0);});
  // ---- eyelids ----
  const bl=blinkP(t);const sq=clamp(1-(E.eye||1),0,.45);
  P.eyes.forEach(([ex,ey])=>{const X=ex+o[0],Y=ey+o[1];const c=Math.max(1-bl,sq*.8);if(c<.04)return;const ew=15,eh=8;
    c2.save();c2.beginPath();c2.ellipse(X,Y,ew+2,eh+2,0,0,7);c2.clip();
    const lid=(eh*2+4)*c;const g=c2.createLinearGradient(0,Y-eh-2,0,Y-eh-2+lid);g.addColorStop(0,P.skin);g.addColorStop(1,P.skinD);
    c2.fillStyle=g;c2.fillRect(X-ew-3,Y-eh-3,ew*2+6,lid+1);
    c2.strokeStyle='rgba(30,15,10,.85)';c2.lineWidth=2;c2.beginPath();c2.moveTo(X-ew-2,Y-eh-2+lid);c2.quadraticCurveTo(X,Y-eh+lid+1.5,X+ew+2,Y-eh-2+lid);c2.stroke();c2.restore();});
  // head mask
  c2.globalCompositeOperation='destination-in';c2.drawImage(P.mask,0,0);c2.globalCompositeOperation='source-over';}
function blinkP(t){const period=3.3,ph=(t+0.9)%period;const d=0.16;let v=1;if(ph<d)v=Math.abs(Math.cos(ph/d*Math.PI));
  const ph2=(t+2.2)%7.7;if(ph2<d)v=Math.min(v,Math.abs(Math.cos(ph2/d*Math.PI))); // occasional double blink
  return v;}
const PBODY={idle:[0,0,1,0],explain:[0,0,1,0],explainWide:[0,-8,1.01,0],point:[0,0,1,0],holdKey:[0,0,1,0],shock:[0,-26,1.035,-.01],shrug:[0,-12,1,.012],fist:[0,-14,1.02,.008]};
function poseBody(t,tl){let cur=PBODY[tl[0][1]]||PBODY.idle;for(let i=1;i<tl.length;i++){if(t>=tl[i][0]){const n=PBODY[tl[i][1]]||PBODY.idle;const p=eBack2(prog(t,tl[i][0],.35));cur=cur.map((v,k)=>lerp(v,n[k],p));}}return cur;}
function imgAt(t,tl){let cur=tl[0][1]==='point'?'point':'explain',since=-9,prev=cur;for(let i=1;i<tl.length;i++){if(t>=tl[i][0]){const n=tl[i][1]==='point'?'point':'explain';if(n!==cur){prev=cur;cur=n;since=tl[i][0];}}}return {cur,prev,since};}
// x,y = where the face centre sits on screen, sc = image scale
function photoHost(t,{x=540,y=720,sc=1.1,poses=[[0,'explain']],exprs=[[0,'happy']],enter=null,glow=true}={}){
  const E=exprAt(t,exprs),M=mouthAt(t),e=talkE(t),B=poseBody(t,poses);const sw=imgAt(t,poses);
  let ox=0,al=1;if(enter!=null){const p=eBack2(prog(t,enter,.5));ox=(1-p)*380;al=clamp(prog(t,enter,.22));}
  const xp=clamp(prog(t,sw.since,.28));
  const layers=xp<1?[[sw.prev,1-xp],[sw.cur,xp]]:[[sw.cur,1]];
  let ret=null;
  for(const [k,a] of layers){const P=PH[k],im=IM[P.img];
    buildFace(t,P,im,E,M);
    const breathe=Math.sin(t*2.3),sway=.008*Math.sin(t*.9)+.004*Math.sin(t*2.1)+B[3];
    const s=sc*B[2]*(k!==sw.cur?1:lerp(.985,1,eOut(xp)));
    ctx.save();ctx.globalAlpha=al*a;
    // body transform: pivot at bottom centre of the image
    const px=x+ox+B[0],py=y+B[1]-e*7+breathe*2;
    ctx.translate(px,py);ctx.translate(0,(1536-P.fc[1])*s);ctx.rotate(sway+e*.004);ctx.scale(1,1+breathe*.004);ctx.translate(0,-(1536-P.fc[1])*s);
    ctx.scale(s,s);ctx.translate(-P.fc[0],-P.fc[1]);
    if(glow){ctx.shadowColor='rgba(150,80,255,0.5)';ctx.shadowBlur=36;}
    ctx.drawImage(im,0,0);ctx.shadowBlur=0;
    // head layer: tilt + nod around the neck
    const tilt=Math.sin(t*1.25)*.012+e*.01*Math.sin(t*6.3)+(E.brow>.8?-.008:0),nod=e*2.2+Math.sin(t*3.1)*e*1.2;
    ctx.translate(P.neck[0],P.neck[1]+nod);ctx.rotate(tilt);ctx.translate(-P.neck[0],-P.neck[1]);
    ctx.translate(P.fc[0],P.fc[1]);ctx.rotate(P.sl*Math.PI/180);ctx.drawImage(P.c2,-CW/2,-CH/2);
    ctx.restore();
    if(k===sw.cur){const mp=([ix,iy])=>[px+(ix-P.fc[0])*s,py+(iy-P.fc[1])*s];ret={hands:mp(P.hands),handL:mp(P.hands),handR:mp(P.hands),head:mp(P.fc),tip:k==='point'?mp(P.hands):null};}}
  return ret;}
