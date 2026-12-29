#!/bin/bash
# verify_mp4.sh FILE.mp4 -> size, length, loudness, speech text of the final mix, and /tmp/frames_<name>.jpg (10 frames)
f=$1; n=$(basename $f .mp4); d=/tmp/v_$n; mkdir -p $d
ffprobe -v error -select_streams v -show_entries stream=width,height,r_frame_rate:format=duration -of csv=p=0 $f | tr '\n' ' '
ffmpeg -hide_banner -i $f -af ebur128=peak=true -vn -f null - 2>&1 | grep -E "^ +(I|Peak):" | tr '\n' ' '; echo
ffmpeg -v error -y -i $f -ac 1 -ar 16000 $d/a.wav; ffmpeg -v error -y -i $f -vf "fps=1/6,scale=324:-1,tile=5x2" -frames:v 1 /tmp/frames_$n.jpg
python3 - $d/a.wav <<'P' 2>/dev/null
import sys,os,wave,numpy as np,sherpa_onnx
M=os.path.expanduser('~/asr/sherpa-onnx-whisper-base.en/')
r=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=M+'base.en-encoder.int8.onnx',decoder=M+'base.en-decoder.int8.onnx',tokens=M+'base.en-tokens.txt',language='en',task='transcribe')
w=wave.open(sys.argv[1]);a=np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(np.float32)/32768
for i in range(0,len(a),16000*20):
    s=r.create_stream();s.accept_waveform(16000,a[i:i+16000*20]);r.decode_stream(s);print(s.result.text.strip())
P
