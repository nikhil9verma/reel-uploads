#!/usr/bin/env python3
"""Check every voiced line says its text once (catches skipped words, repeats, or read-aloud directions).
usage: python3 asr_verify.py lines.json BUILD_DIR   -> prints WER per line; exit 1 if any line > 0.25 (delete BUILD_DIR/lines/NN.wav and re-run TTS)"""
import os, sys, json, re, subprocess, wave, numpy as np
M = os.path.expanduser('~/asr/sherpa-onnx-whisper-base.en/')
if not os.path.exists(M):
    os.makedirs(os.path.expanduser('~/asr'), exist_ok=True)
    subprocess.run(['pip', 'install', '-q', 'sherpa-onnx'], check=True)
    subprocess.run(f'cd ~/asr && curl -sSL -o w.tar.bz2 https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-whisper-base.en.tar.bz2 && tar xjf w.tar.bz2 && rm w.tar.bz2', shell=True, check=True)
import sherpa_onnx
rec = sherpa_onnx.OfflineRecognizer.from_whisper(encoder=M + 'base.en-encoder.int8.onnx', decoder=M + 'base.en-decoder.int8.onnx', tokens=M + 'base.en-tokens.txt', language='en', task='transcribe')
NUM = {'2030': 'twenty thirty', '2027': 'twenty twenty seven'}
def norm(t):
    t = t.lower()
    for k, v in NUM.items(): t = t.replace(k, v)
    return re.sub(r'[^a-z0-9 ]', ' ', t.replace('-', ' ')).split()
def wer(r, h):
    D = np.zeros((len(r) + 1, len(h) + 1)); D[:, 0] = range(len(r) + 1); D[0, :] = range(len(h) + 1)
    for i in range(1, len(r) + 1):
        for j in range(1, len(h) + 1): D[i, j] = min(D[i-1, j] + 1, D[i, j-1] + 1, D[i-1, j-1] + (r[i-1] != h[j-1]))
    return D[-1, -1] / max(1, len(r))
L = json.load(open(sys.argv[1])); bad = []
for i, l in enumerate(L):
    with wave.open(f'{sys.argv[2]}/lines/{i:02d}.wav') as w: a = np.frombuffer(w.readframes(w.getnframes()), '<i2').astype(np.float32) / 32768; sr = w.getframerate()
    if sr != 16000: a = np.interp(np.arange(0, len(a), sr / 16000), np.arange(len(a)), a).astype(np.float32)
    s = rec.create_stream(); s.accept_waveform(16000, a); rec.decode_stream(s); h = s.result.text
    e = wer(norm(l['text']), norm(h)); flag = ' <-- CHECK' if e > 0.25 else ''
    print(f'{i:02d} wer={e:.2f}{flag} | {h.strip()}')
    if e > 0.25: bad.append(i)
sys.exit(1 if bad else 0)
