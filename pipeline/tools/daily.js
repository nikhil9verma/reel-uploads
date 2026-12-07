// ---------- daily reels: shared helpers (one scene per script line; words carry line index in [3]) ----------
const LS=li=>{const w=WORDS.find(w=>w[3]===li);return w?w[1]:0};
const at=(word,n=0,after=0)=>ws(wi(word,n,after));
function buildFromLines(F,HOST){S=[];TOTAL=+(WORDS[WORDS.length-1][2]+1.3).toFixed(2);window.TOTAL=TOTAL;
  const B=[0];for(let i=1;i<F.length;i++)B.push(LS(i)-0.12);B.push(TOTAL);
  F.forEach((f,i)=>scene(B[i],B[i+1],f,!!HOST[i]));HOSTW=S.filter(s=>s.host).map(s=>[s.a,s.b]);
  window.SCENES=S.map(s=>[s.a,s.b,s.fn.name]);window.ACC=A;}
function pop(t,a,d=.4){return eBack(prog(t,a,d));}
function inAt(t,a,fn,d=.4){const p=pop(t,a,d);if(p<=0)return;fn(p);}
function scaled(x,y,p,fn){ctx.save();ctx.translate(x,y);ctx.scale(p,p);fn();ctx.restore();}
function padlock(x,y,s,{col=C.gold,crack=0,open=0,glow=0,body='#1F2937'}={}){ctx.save();ctx.translate(x,y);
  if(glow){ctx.shadowColor=col;ctx.shadowBlur=60*glow;}
  ctx.strokeStyle=col;ctx.lineWidth=s*.16;ctx.lineCap='round';ctx.beginPath();const lift=open*s*.35;ctx.arc(0,-s*.35-lift,s*.38,Math.PI,0);ctx.lineTo(s*.38,-s*.1-lift*(1-open));ctx.moveTo(-s*.38,-s*.35-lift);ctx.lineTo(-s*.38,-s*.1);ctx.stroke();
  ctx.fillStyle=col;rr(-s*.6,-s*.18,s*1.2,s*.95,s*.14);ctx.fill();ctx.shadowBlur=0;ctx.fillStyle=body;ctx.beginPath();ctx.arc(0,s*.2,s*.13,0,7);ctx.fill();ctx.fillRect(-s*.05,s*.2,s*.1,s*.3);
  if(crack>0){ctx.strokeStyle='#0B0D1E';ctx.lineWidth=s*.05;ctx.lineJoin='round';const P=[[-s*.6,0],[-s*.25,s*.12],[-s*.33,s*.32],[s*.05,s*.38],[0,s*.55],[s*.3,s*.77]];
    ctx.beginPath();ctx.moveTo(...P[0]);const n=Math.max(1,Math.floor(crack*(P.length-1)));for(let i=1;i<=n;i++)ctx.lineTo(...P[i]);ctx.stroke();}
  ctx.restore();}
function lineChart(x,y,w,h,pts,p,col=C.red,lw=10){ctx.save();ctx.strokeStyle='rgba(255,255,255,.15)';ctx.lineWidth=2;for(let i=0;i<5;i++){ctx.beginPath();ctx.moveTo(x,y+i*h/4);ctx.lineTo(x+w,y+i*h/4);ctx.stroke();}
  const n=pts.length-1,m=p*n;ctx.strokeStyle=col;ctx.lineWidth=lw;ctx.lineJoin='round';ctx.lineCap='round';ctx.beginPath();
  for(let i=0;i<=Math.floor(m);i++){const X=x+i/n*w,Y=y+h*(1-pts[i]);i?ctx.lineTo(X,Y):ctx.moveTo(X,Y);}
  const i0=Math.floor(m),f=m-i0;let ex=x+i0/n*w,ey=y+h*(1-pts[i0]);if(i0<n){ex=x+(i0+f)/n*w;ey=y+h*(1-lerp(pts[i0],pts[i0+1],f));ctx.lineTo(ex,ey);}ctx.stroke();
  ctx.fillStyle=col;ctx.beginPath();ctx.arc(ex,ey,lw*1.4,0,7);ctx.fill();ctx.restore();return [ex,ey];}
function bubble(x,y,w,h,txt,{col='#fff',fg=C.navy,size=44,tail=1,a=1}={}){if(a<=0)return;ctx.save();ctx.globalAlpha=a;ctx.fillStyle=col;ctx.shadowColor='rgba(0,0,0,.25)';ctx.shadowBlur=24;rr(x-w/2,y-h/2,w,h,h*.3);ctx.fill();
  ctx.beginPath();ctx.moveTo(x-w*.25*tail,y+h/2-2);ctx.lineTo(x-w*.32*tail,y+h/2+40);ctx.lineTo(x-w*.1*tail,y+h/2-2);ctx.fill();ctx.shadowBlur=0;
  ctx.fillStyle=fg;ctx.font=`${size}px Anton`;ctx.textAlign='center';ctx.textBaseline='middle';txt.split('\n').forEach((l,i,L)=>ctx.fillText(l,x,y+(i-(L.length-1)/2)*size*1.15));ctx.restore();}
function counter(x,y,v0,v1,t,a,d,fmt,size,col,opt){if(t<a)return;const v=lerp(v0,v1,eOut(prog(t,a,d)));bigText(x,y,fmt(v),size,col,opt);}
function noteBox(t,txt){note(540,1560,txt,{size:26,col:'rgba(255,255,255,.75)'});}
