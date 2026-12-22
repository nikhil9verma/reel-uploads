#!/usr/bin/env python3
"""Gemini often reads the AUDIO PROFILE / DIRECTOR'S NOTES aloud before the script. Find where the script really starts
in BUILD_DIR/take_raw.wav, keep only that part, and set up lines_orig/ for resplit_lines.py (free, no TTS request).
usage: python3 cut_preamble.py lines.json BUILD_DIR   then: SIL=.06 python3 resplit_lines.py lines.json BUILD_DIR,
rerun gemini_tts.py with GEMINI_API_KEY unset (writes words.json), and asr_verify.py"""
import sys, os, json, re, wave, difflib, numpy as np, sherpa_onnx
L = json.load(open(sys.argv[1])); B = sys.argv[2]; SR = 24000
M = os.path.expanduser('~/asr/sherpa-onnx-whisper-base.en/')
rec = sherpa_onnx.OfflineRecognizer.from_whisper(encoder=M+'base.en-encoder.int8.onnx', decoder=M+'base.en-decoder.int8.onnx', tokens=M+'base.en-tokens.txt', language='en', task='transcribe')
with wave.open(f'{B}/take_raw.wav') as w: a = np.frombuffer(w.readframes(w.getnframes()), '<i2').astype(np.float32) / 32768
quiet = np.convolve(np.abs(a), np.ones(int(.03*SR))/int(.03*SR), 'same') < 0.01
segs, start, sil = [], None, 0
for k in range(0, len(a), 240):
    if not quiet[k]:
        start = k if start is None else start; sil = 0; last = k
    elif start is not None:
        sil += 240
        if sil >= .25*SR: segs.append((start, last)); start = None
if start is not None: segs.append((start, last))
norm = lambda t: re.sub(r'[^a-z ]', ' ', t.lower()).split()
txt = []
for s, e in segs:
    st = rec.create_stream(); st.accept_waveform(SR, a[max(0, s-1200):e+2400]); rec.decode_stream(st); txt.append(st.result.text.strip()); print(f'{s/SR:6.2f}-{e/SR:6.2f} {txt[-1]}')
want = norm(L[0]['text'])
def score(i):
    got = sum((norm(x) for x in txt[i:i+5]), [])[:len(want)]
    return difflib.SequenceMatcher(None, want, got).ratio()
sc = [score(i) for i in range(len(segs))]; top = max(sc); i = max(k for k, v in enumerate(sc) if v >= top - .02)
print(f'script starts at segment {i}, {segs[i][0]/SR:.2f}s, match {sc[i]:.2f}')
if sc[i] < .6: sys.exit('no confident start found; check by hand')
cut = max(0, segs[i][0] - int(.06*SR)); os.makedirs(f'{B}/lines_orig', exist_ok=True)
def wr(p, x):
    with wave.open(p, 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x*32767).astype('<i2').tobytes())
wr(f'{B}/lines_orig/00.wav', a[cut:])
for k in range(1, len(L)): wr(f'{B}/lines_orig/{k:02d}.wav', np.zeros(240, np.float32))
