#!/bin/bash
# build_reel.sh REEL_DIR OUT_NAME MUSIC_FILE [thump_keys]   (REEL_DIR has lines.json + scenes.js; needs GEMINI_API_KEY)
# stages: voice (Gemini Orus, cached per line) -> page -> render 1080x1920 30fps -> whooshes/thumps -> mix -14 LUFS
set -e
P=$(cd "$(dirname "$0")/.." && pwd); T=$P/tools
R=$(realpath "$1"); OUT=$2; MUS=$(realpath "$3"); TH=${4:-twist}
B=$HOME/b/$(basename $R); mkdir -p $B; [ -d $B/src ] || { cp -r $P/kit/src $B/src; cp $P/kit/render.js $P/kit/serve.js $B/; }
cd $B
[ "${SKIP_TTS:-0}" = 1 ] || python3 $T/gemini_tts.py $R/lines.json $B Orus
cp src/words.json $R/words.json
cat $T/base/head.html $T/common2.js $T/daily.js $R/scenes.js $T/base/tail.html > src/index.html
rm -f silent.mp4; SRC=$B/src NODE_PATH=$(npm root -g) timeout 1500 node render.js > render.log 2>&1 || { tail render.log; exit 1; }
if grep -q ERR render.log; then grep ERR render.log; exit 1; fi
FXONLY=1 python3 $T/audio_gen3.py scenes.json $TH
bash $T/mix3.sh $R/$OUT "$MUS"
echo "DONE $R/$OUT $(ffprobe -v error -show_entries format=duration -of csv=p=0 $R/$OUT)s"
