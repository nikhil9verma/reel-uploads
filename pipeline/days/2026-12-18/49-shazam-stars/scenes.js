// ---------- reel 49: how Shazam names a song (2002 "2580" dial-in, spectrogram, constellation peaks, hash pairs, matching) ----------
const K={sky:'#0B1026',star:'#FDE68A',cyan:'#22D3EE',pink:'#F472B6',ok:'#22C55E'};
const aw=(w,li,last=0)=>{let r=null;for(const x of WORDS)if(x[3]===li&&norm(x[0])===norm(w)){r=x[1];if(!last)return r;}if(r!==null)return r;console.error('anchor missing',w,li);return LS(li);};
function oldPhone(x,y,s,txt){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle='#334155';rr(-110,-260,220,520,50);ctx.fill();ctx.fillStyle='#A3E635';rr(-80,-200,160,120,10);ctx.fill();
  ctx.fillStyle='#1A2E05';ctx.font='54px Anton';ctx.textAlign='center';ctx.fillText(txt,0,-118);
  for(let r=0;r<4;r++)for(let c=0;c<3;c++){ctx.fillStyle='#CBD5E1';rr(-80+c*58,-40+r*62,46,46,12);ctx.fill();ctx.fillStyle='#0F172A';ctx.font='30px Anton';ctx.fillText('123456789*0#'[r*3+c],-57+c*58,-6+r*62);}ctx.restore();}
function speaker(x,y,s,t){ctx.save();ctx.translate(x,y);ctx.fillStyle='#1F2937';rr(-110*s,-170*s,220*s,340*s,20*s);ctx.fill();
  [[-80,40],[60,70]].forEach(([oy,r])=>{const k=1+.06*Math.sin(t*12);ctx.fillStyle='#111827';ctx.beginPath();ctx.arc(0,oy*s,r*s*k,0,7);ctx.fill();ctx.strokeStyle='#4B5563';ctx.lineWidth=6*s;ctx.stroke();});ctx.restore();}
function noteSym(x,y,s,col){ctx.save();ctx.fillStyle=col;ctx.strokeStyle=col;ctx.lineWidth=6*s;ctx.beginPath();ctx.ellipse(x,y,16*s,12*s,-.4,0,7);ctx.fill();ctx.beginPath();ctx.moveTo(x+14*s,y);ctx.lineTo(x+14*s,y-60*s);ctx.lineTo(x+40*s,y-48*s);ctx.stroke();ctx.restore();}
function flyNotes(t,x0,y0,x1,y1,col){for(let i=0;i<4;i++){const p=(t*.6+i/4)%1;noteSym(lerp(x0,x1,p),lerp(y0,y1,p)-Math.sin(p*Math.PI)*80,1,col);}}
const PEAKS=[];for(let i=0;i<46;i++)PEAKS.push([150+rand(i*3.1+.7)*780,560+rand(i*5.3+.2)*780,.3+rand(i*7.7)*.7]);
function spectro(x,y,w,h,t,on=1){ctx.save();const cw=w/30,ch=h/22;for(let i=0;i<30;i++)for(let j=0;j<22;j++){const v=.5+.5*Math.sin(i*.7+j*1.3+Math.sin(i*j*.11)*2);const a=on*(.15+.6*v*v);ctx.fillStyle=`rgba(244,114,182,${a})`;ctx.fillRect(x+i*cw,y+h-(j+1)*ch,cw-2,ch-2);}ctx.restore();}
function stars(t,a,n,col=K.star){for(let i=0;i<Math.min(n,PEAKS.length);i++){const [x,y,s]=PEAKS[i];const p=clamp(prog(t,a+i*.04,.3));if(p<=0)continue;const r=(10+10*s)*p*(1+.15*Math.sin(t*5+i));
  const g=ctx.createRadialGradient(x,y,0,x,y,r*3);g.addColorStop(0,'rgba(253,230,138,.9)');g.addColorStop(1,'rgba(253,230,138,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r*3,0,7);ctx.fill();
  ctx.fillStyle=col;ctx.beginPath();ctx.arc(x,y,r*.7,0,7);ctx.fill();ctx.strokeStyle=col;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x-r*2,y);ctx.lineTo(x+r*2,y);ctx.moveTo(x,y-r*2);ctx.lineTo(x,y+r*2);ctx.stroke();}}
function buildScenes(){A={};
  A.two0=aw('two',0);A.dial0=aw('dialled',0);A.speaker0=aw('speaker',0);
  A.shazam1=aw('shazam',1);A.london1=aw('london',1);A.store1=aw('store',1);
  A.tap2=aw('tap',2);A.noisy2=aw('noisy',2);A.chai2=aw('chai',2);
  A.map3=aw('map',3);A.time3=aw('time',3);A.pitch3=aw('pitch',3);
  A.loud4=aw('loudest',4);A.stars4=aw('stars',4);
  A.pairs5=aw('pairs',5);A.codes5=aw('codes',5);A.far5=aw('far',5);
  A.twist=aw('twist',6);A.honk6=aw('honking',6);A.chat6=aw('chatter',6);A.survive6=aw('survive',6);
  A.millions7=aw('millions',7);A.line7=aw('line',7);A.yours7=aw('song',7,1);
  A.apple8=aw('apple',8);A.year8=aw('eighteen',8);A.four8=aw('four',8);
  A.digits9=aw('digits',9);A.tap9=aw('tap',9);A.sky9=aw('sky',9);
  buildFromLines([sHook,sLondon,sChai,sMap,sStars,sPairs,sTwist,sMatch,sApple,sPayoff],[1,0,0,0,0,0,1,0,0,1]);}
function sHook(t,a,b){bgStudio('#E0F2FE','#BAE6FD');const dg=clamp(prog(t,A.dial0,1.2));const txt='2580'.slice(0,Math.floor(dg*4.99));
  speaker(250,1000,.8,t);oldPhone(250,640,.8,txt||'_');if(t>A.speaker0-.3)flyNotes(t,250,900,250,520,C.blue);
  photoHost(t,{x:800,y:780,sc:.8,poses:[[0,'point'],[A.speaker0,'explain']],exprs:[[0,'excited'],[A.speaker0,'smirk']]});
  inAt(t,A.dial0-.1,p=>scaled(300,1210,p,()=>label(0,0,'DIAL 2580',{size:56,col:C.navy,fg:'#fff'})));
  inAt(t,A.speaker0-.1,p=>scaled(300,1290,p,()=>label(0,0,'HOLD IT TO THE SPEAKER',{size:34,col:C.gold,fg:C.navy})));
  headline(t,'THE YEAR 2002',.05,{y:280,size:110,col:C.navy});}
function sLondon(t,a,b){bgDark();ctx.strokeStyle='rgba(255,255,255,.5)';ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(140,960);ctx.lineTo(940,960);ctx.stroke();
  [[220,'2002','SHAZAM 2580',A.shazam1,K.cyan],[860,'2008','APP STORE',A.store1,C.gold]].forEach(([x,y,l,at,c])=>inAt(t,at-.15,p=>{ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,960,22*p,0,7);ctx.fill();scaled(x,860,p,()=>bigText(0,0,y,90,c,{stroke:C.navy}));scaled(x,1060,p,()=>label(0,0,l,{size:38,col:c,fg:C.navy}));}));
  inAt(t,A.london1-.1,p=>scaled(540,650,p,()=>label(0,0,'BORN IN LONDON',{size:50,col:'#fff',fg:C.navy})));
  inAt(t,A.store1+.2,p=>scaled(540,1240,p,()=>bigText(0,0,'6 YEARS EARLIER',70,'#fff',{stroke:C.red})));
  headline(t,'BEFORE APPS',a+.05,{y:300,col:K.cyan,fg:C.navy,size:116});}
function sChai(t,a,b){bgStudio('#FEF3C7','#FCD34D');ctx.fillStyle='#92400E';rr(120,1080,840,40,10);ctx.fill();
  [[260,'#FFF7ED'],[420,'#FFF7ED'],[640,'#FFF7ED']].forEach(([x,c],i)=>{ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(x-45,960);ctx.lineTo(x+45,960);ctx.lineTo(x+32,1080);ctx.lineTo(x-32,1080);ctx.fill();ctx.fillStyle='#B45309';ctx.fillRect(x-42,968,84,24);
    for(let k=0;k<2;k++){const ph=(t*.8+k/2+i*.3)%1;ctx.strokeStyle=`rgba(120,53,15,${.5*(1-ph)})`;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(x-10+k*20,940-ph*120);ctx.quadraticCurveTo(x+20,900-ph*120,x-10+k*20,860-ph*120);ctx.stroke();}});
  ctx.save();ctx.translate(820,860);ctx.rotate(-.12);ctx.fillStyle='#111827';rr(-90,-170,180,340,30);ctx.fill();ctx.fillStyle='#1D4ED8';rr(-75,-150,150,300,18);ctx.fill();
  const pu=1+.08*Math.sin(t*8);ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(0,0,48*pu,0,7);ctx.fill();ctx.fillStyle='#1D4ED8';ctx.font='54px Anton';ctx.textAlign='center';ctx.fillText('?',0,20);ctx.restore();
  flyNotes(t,140,700,700,620,C.navy);
  inAt(t,A.tap2-.1,p=>scaled(820,620,p,()=>label(0,0,'ONE TAP',{size:48,col:C.blue,fg:'#fff'})));
  inAt(t,A.noisy2-.1,p=>{scaled(280,600,p,()=>label(0,0,'HONK!',{size:44,col:C.red,fg:'#fff'}));scaled(330,1250,p,()=>label(0,0,'CHAI SHOP NOISE',{size:42,col:C.navy,fg:'#fff'}));});
  headline(t,'WHICH SONG?',a+.05,{y:300,col:C.navy,fg:'#fff',size:120});}
function sMap(t,a,b){bgDark();const p=clamp(prog(t,A.map3-.2,1));ctx.save();ctx.beginPath();ctx.rect(120,520,840*p,840);ctx.clip();spectro(120,520,840,840,t);ctx.restore();
  ctx.strokeStyle='#fff';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(120,500);ctx.lineTo(120,1360);ctx.lineTo(980,1360);ctx.stroke();
  inAt(t,A.time3-.1,p=>scaled(860,1410,p,()=>label(0,0,'TIME →',{size:40,col:'#fff',fg:C.navy})));
  inAt(t,A.pitch3-.1,p=>scaled(250,480,p,()=>label(0,0,'↑ PITCH',{size:40,col:K.pink,fg:'#fff'})));
  headline(t,'A MAP OF SOUND',a+.05,{y:300,col:K.pink,fg:'#fff',size:110});}
function sStars(t,a,b){const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,K.sky);g.addColorStop(1,'#1E1B4B');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  const fade=1-clamp(prog(t,A.loud4-.2,.8));if(fade>0)spectro(120,520,840,840,t,fade);stars(t,A.loud4-.1,40);
  inAt(t,A.loud4,p=>scaled(540,1430,p,()=>label(0,0,'KEEP ONLY THE LOUDEST',{size:44,col:K.star,fg:C.navy})));
  headline(t,'LIKE STARS',a+.05,{y:300,col:K.star,fg:C.navy,size:120});}
function sPairs(t,a,b){ctx.fillStyle=K.sky;ctx.fillRect(0,0,W,H);stars(t,-99,40);const prs=[[0,5],[3,9],[12,17],[20,26],[7,30]];
  prs.forEach(([i,j],k)=>{const p=clamp(prog(t,A.pairs5+k*.3,.4));if(p<=0)return;const [x1,y1]=PEAKS[i],[x2,y2]=PEAKS[j];ctx.strokeStyle=K.cyan;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(lerp(x1,x2,p),lerp(y1,y2,p));ctx.stroke();});
  inAt(t,A.codes5-.1,p=>scaled(540,1300,p,()=>{glassPanel(-380,-70,760,140,1);bigText(0,20,'NOTE A + NOTE B + GAP',50,'#fff',{stroke:C.navy});}));
  inAt(t,A.far5-.1,p=>scaled(540,1440,p,()=>label(0,0,'= ONE TINY CODE',{size:44,col:K.cyan,fg:C.navy})));
  headline(t,'CONNECT THE STARS',a+.05,{y:300,col:K.cyan,fg:C.navy,size:100});}
function sTwist(t,a,b){studio(t,{zoom:1.05,dim:.15});photoHost(t,{x:810,y:780,sc:1.0,enter:a,poses:[[a,'point'],[A.survive6-.3,'fist']],exprs:[[a,'suspicious'],[A.survive6,'excited']]});
  [['HONKING',A.honk6,'#fff'],['CHATTER',A.chat6,'#fff'],['PEAKS SURVIVE',A.survive6,C.gold]].forEach((r,i)=>inAt(t,r[1]-.1,p=>scaled(290,760+i*160,p,()=>{label(0,0,r[0],{size:48,col:r[2],fg:C.navy});if(i<2)cross(170,0,30,p);})));
  headline(t,'THE TWIST',a+.05,{y:280,col:C.red,fg:'#fff',size:110});}
function sMatch(t,a,b){bgDark();for(let i=0;i<5;i++){const y=600+i*150;const hit=i===2&&t>A.line7;ctx.fillStyle=hit?'rgba(34,197,94,.3)':'rgba(255,255,255,.08)';rr(120,y,840,120,20);ctx.fill();
    for(let k=0;k<8;k++){const x=180+k*95;const al=hit?1:.35;ctx.fillStyle=hit?K.ok:`rgba(255,255,255,${al})`;ctx.beginPath();ctx.arc(x,y+60+(hit?0:Math.sin(k*2.1+i)*30),9,0,7);ctx.fill();}
    ctx.fillStyle='#fff';ctx.font='32px Montserrat';ctx.textAlign='left';ctx.fillText('SONG #'+(48213+i*977),140,y+34);}
  inAt(t,A.millions7-.1,p=>scaled(540,520,p,()=>label(0,0,'MILLIONS OF SONGS',{size:46,col:'#fff',fg:C.navy})));
  inAt(t,A.line7-.1,p=>{tick(980,860,50,p);scaled(540,1420,p,()=>bigText(0,0,'MATCH!',110,K.ok,{stroke:'#fff'}));});
  headline(t,'LINE THEM UP',a+.05,{y:300,col:K.ok,fg:'#fff',size:116});}
function sApple(t,a,b){bgStudio('#F1F5F9','#CBD5E1');inAt(t,A.apple8-.1,p=>scaled(540,640,p,()=>label(0,0,'APPLE BUYS SHAZAM',{size:56,col:C.navy,fg:'#fff'})));
  inAt(t,A.year8-.2,p=>scaled(540,820,p,()=>bigText(0,0,'2018',120,C.blue,{stroke:'#fff'})));
  counter(540,1100,0,400,t,A.four8-.2,1.2,v=>'$'+Math.round(v)+'M',170,C.red,{stroke:'#fff'});
  inAt(t,A.four8,p=>scaled(540,1260,p,()=>label(0,0,'REPORTED PRICE',{size:40,col:C.gold,fg:C.navy})));
  note(540,440,'Price reported by media; not officially disclosed',{size:26});
  headline(t,'THE BIG BUYOUT',a+.05,{y:300,col:C.red,fg:'#fff',size:110});}
function sPayoff(t,a,b){const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,K.sky);g.addColorStop(1,'#312E81');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);stars(t,a-5,46);
  photoHost(t,{x:800,y:800,sc:1.0,enter:a,poses:[[a,'explain'],[A.sky9-.4,'point']],exprs:[[a,'happy'],[A.sky9,'smirk']]});
  inAt(t,A.digits9-.1,p=>scaled(290,700,p,()=>label(0,0,'2002: DIAL 2580',{size:40,col:'#fff',fg:C.navy})));
  inAt(t,A.tap9-.1,p=>scaled(290,840,p,()=>label(0,0,'NOW: ONE TAP',{size:40,col:K.cyan,fg:C.navy})));
  inAt(t,A.sky9-.1,p=>scaled(290,1060,p,()=>bigText(0,0,'SONG = STARS',70,K.star,{stroke:C.navy})));
  headline(t,'SAME TRICK',a+.05,{y:280,col:K.star,fg:C.navy,size:116});}
