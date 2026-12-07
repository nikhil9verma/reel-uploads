// quick check: load page, report errors, save stills at given times
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await require(process.cwd()+'/serve.js')(p);await p.goto('http://reel.local/index.html');await p.evaluate(()=>window.ready);
const sc=await p.evaluate(()=>window.SCENES);console.log('TOTAL',await p.evaluate(()=>TOTAL));
for(const [a,bb,n] of sc){const t=(a+bb)/2+0.4;await p.evaluate(t=>window.renderAt(t),t);const d=await p.evaluate(()=>document.getElementById('c').toDataURL('image/jpeg',.6));require('fs').writeFileSync(`shot_${n}.jpg`,Buffer.from(d.split(',')[1],'base64'));}
console.log(errs.join('\n')||'no errors');await b.close();})();
