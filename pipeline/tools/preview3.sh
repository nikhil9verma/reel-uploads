#!/bin/bash
# preview3.sh REEL_DIR -> /tmp/sheet3_<name>.jpg : every scene at 25%, 55% and 90% (uses REEL_DIR/words.json), ~20 s
set -e
P=$(cd "$(dirname "$0")/.." && pwd); T=$P/tools; R=$(realpath "$1"); N=$(basename $R); B=$HOME/b/$N; export NODE_PATH=$(npm root -g)
cd $B; cp $R/words.json src/words.json; cat $T/base/head.html $T/common2.js $T/daily.js $R/scenes.js $T/base/tail.html > src/index.html
cat > shots3.js <<'J'
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await require(process.cwd()+'/serve.js')(p);await p.goto('http://reel.local/index.html');await p.evaluate(()=>window.ready);const sc=await p.evaluate(()=>window.SCENES);let i=0;
for(const [a,e] of sc)for(const f of [.25,.55,.9]){const d=await p.evaluate(t=>{window.renderAt(t);return document.getElementById('c').toDataURL('image/jpeg',.7)},a+(e-a)*f);require('fs').writeFileSync(`s3_${String(i++).padStart(2,'0')}.jpg`,Buffer.from(d.split(',')[1],'base64'));}
console.log([...new Set(errs)].join('\n')||'no errors');await b.close();})();
J
SRC=$B/src timeout 100 node shots3.js
python3 -c "
from PIL import Image;import glob
fs=sorted(glob.glob('s3_*.jpg'));n=9;ims=[Image.open(f).resize((216,384)) for f in fs]
s=Image.new('RGB',(216*n,384*((len(ims)+n-1)//n)));[s.paste(im,((i%n)*216,(i//n)*384)) for i,im in enumerate(ims)];s.save('/tmp/sheet3_$N.jpg',quality=88)"
