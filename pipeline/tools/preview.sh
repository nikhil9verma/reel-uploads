#!/bin/bash
# preview.sh REEL_DIR  -> contact sheet /tmp/sheet_<name>.jpg of every scene using estimated timings (no voice needed)
set -e
P=$(cd "$(dirname "$0")/.." && pwd); T=$P/tools; R=$(realpath "$1"); B=$HOME/b/$(basename $R)
mkdir -p $B; [ -d $B/src ] || { cp -r $P/kit/src $B/src; cp $P/kit/render.js $P/kit/serve.js $B/; }
cd $B; [ -f $R/words.json ] && cp $R/words.json src/words.json || python3 $T/est_words.py $R/lines.json src/words.json
cat $T/base/head.html $T/common2.js $T/daily.js $R/scenes.js $T/base/tail.html > src/index.html
rm -f shot_*.jpg; SRC=$B/src timeout 180 node $T/check.js
python3 -c "
from PIL import Image;import glob,os
fs=sorted(glob.glob('shot_*.jpg'),key=os.path.getmtime);ims=[Image.open(f).resize((270,480)) for f in fs]
s=Image.new('RGB',(270*5,480*((len(ims)+4)//5)));[s.paste(im,((i%5)*270,(i//5)*480)) for i,im in enumerate(ims)];s.save('/tmp/sheet_$(basename $R).jpg')"
echo /tmp/sheet_$(basename $R).jpg
