#!/bin/bash
# mix3.sh out.mp4 music.mp3 [music_offset_s]  (in build dir; needs voice_raw.wav, fx.wav, silent.mp4)
set -e
OFF=${3:-0}
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 silent.mp4)
ffmpeg -y -loglevel error -i voice_raw.wav -af "aresample=48000,highpass=f=75,equalizer=f=280:t=q:w=1.2:g=-2.5,equalizer=f=3500:t=q:w=1.0:g=2.5,equalizer=f=9000:t=h:w=0.7:g=1.5,deesser=i=0.35,acompressor=threshold=-20dB:ratio=3:attack=8:release=120:makeup=2,alimiter=limit=0.9" voice_proc.wav
# music: loop if short, trim to video, fade in/out, level to ~-20 LUFS before ducking
ffmpeg -y -loglevel error -stream_loop -1 -ss $OFF -i "$2" -t $D -af "aresample=48000,loudnorm=I=-20:TP=-3:LRA=11,afade=t=in:d=0.6,afade=t=out:st=$(python3 -c "print($D-1.8)"):d=1.8" -ac 2 music.wav
ffmpeg -y -loglevel error -i voice_proc.wav -i music.wav -i fx.wav -filter_complex "[0:a]asplit=2[v][sc];[1:a][sc]sidechaincompress=threshold=0.04:ratio=5:attack=40:release=450:makeup=1[md];[2:a]aresample=48000,volume=0.5[fx];[v][md][fx]amix=inputs=3:duration=longest:normalize=0[m]" -map "[m]" -t $D mix_pre.wav
J=$(ffmpeg -hide_banner -i mix_pre.wav -af loudnorm=I=-14:TP=-1.5:LRA=9:print_format=json -f null - 2>&1 | sed -n '/{/,/}/p')
g(){ echo "$J" | python3 -c "import json,sys;print(json.load(sys.stdin)['$1'])"; }
ffmpeg -y -loglevel error -i mix_pre.wav -af "loudnorm=I=-14:TP=-1.5:LRA=9:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset):linear=true,aresample=48000" mix.wav
ffmpeg -y -loglevel error -i silent.mp4 -i mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart "$1"
