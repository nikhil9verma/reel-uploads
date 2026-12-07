const {chromium}=require('playwright');const {spawn}=require('child_process');
(async()=>{const fps=30;const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
p.on('pageerror',e=>console.log('ERR',e.message));
await require('./serve.js')(p);await p.goto('http://reel.local/index.html');await p.evaluate(()=>window.ready);const total=await p.evaluate(()=>window.TOTAL);
require('fs').writeFileSync('scenes.json',JSON.stringify(await p.evaluate(()=>({total:window.TOTAL,scenes:window.SCENES,acc:window.ACC}))));const N=Math.round(total*fps);const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate',String(fps),'-c:v','mjpeg','-i','-','-c:v','libx264','-pix_fmt','yuv420p','-crf','18','-preset','medium','silent.mp4']);
ff.stderr.on('data',d=>process.stderr.write(d));const t0=Date.now();
for(let i=0;i<N;i++){const d=await p.evaluate(t=>{window.renderAt(t);return document.getElementById('c').toDataURL('image/jpeg',0.93)},i/fps);
 const buf=Buffer.from(d.split(',')[1],'base64');if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));if(i%300==0)console.log(i,'/',N,((Date.now()-t0)/1000).toFixed(0)+'s');}
ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();console.log('done',((Date.now()-t0)/1000).toFixed(0)+'s');})();
