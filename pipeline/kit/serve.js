// serve build/src through Playwright request routing (no local server process)
const fs=require('fs'),path=require('path');
const SRC=process.env.SRC;
const TYPES={'.html':'text/html','.js':'text/javascript','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.ttf':'font/ttf'};
module.exports=async p=>{await p.route('http://reel.local/**',r=>{const f=path.join(SRC,decodeURIComponent(new URL(r.request().url()).pathname));
  r.fulfill({status:200,contentType:TYPES[path.extname(f)]||'application/octet-stream',body:fs.readFileSync(f)});});};
