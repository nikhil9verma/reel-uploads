#!/usr/bin/env python3
"""Voice a reel with Gemini TTS, one API call per script line.
usage: GEMINI_API_KEY=... python3 gemini_tts.py lines.json BUILD_DIR [voice=Orus]
Default: ONE request per reel (free tier = 10 requests/day), split into lines at pauses.
PER_LINE=1: one request per line (better acting control, costs ~10 requests). To retake one line, delete lines/NN.wav and run with PER_LINE=1.
lines.json: [{"text": "...", "dir": "delivery direction"}]
Writes BUILD_DIR/voice_raw.wav, BUILD_DIR/src/words.json, BUILD_DIR/lines/NN.wav (cached; delete one to redo it).
The key is read from the environment only and never written anywhere."""
import os, sys, json, base64, re, time, wave, numpy as np, requests
LINES = json.load(open(sys.argv[1])); OUT = sys.argv[2]; VOICE = sys.argv[3] if len(sys.argv) > 3 else 'Orus'
KEY = os.environ.get('GEMINI_API_KEY', '')  # only needed for lines not yet cached
MODELS = ['gemini-3.8-flash-tts']  # fixed voice: do not change without nikhi
SR = 24000; GAP = 0.32
os.makedirs(f'{OUT}/lines', exist_ok=True); os.makedirs(f'{OUT}/src', exist_ok=True)
STYLE = ("You are the narrator of a fast, gripping Instagram tech reel for a young Indian audience. "
         "Speak clear English at a brisk storytelling pace with real emotion.")
def pcm_bytes(d):
    """Gemini may return a full WAV file with a provenance (C2PA) chunk after the audio; keep only the 'data' chunk,
    otherwise that metadata plays as a loud 0.15 s crackle at the end of the reel."""
    if d[:4] == b'RIFF':
        i = 12
        while i + 8 <= len(d):
            n = int.from_bytes(d[i+4:i+8], 'little')
            if d[i:i+4] == b'data': return d[i+8:min(i+8+n, len(d))][:n // 2 * 2]
            i += 8 + n + (n & 1)
    return d[:len(d) // 2 * 2]
def synth(text, direction, raw=None):
    prompt = raw or f"{STYLE} Delivery: {direction}. Say exactly this, nothing else:\n{text}"
    body = {"contents": [{"parts": [{"text": prompt}]}],
            "generationConfig": {"responseModalities": ["AUDIO"],
                                  "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": VOICE}}}}}
    err = None
    for m in MODELS:
        for attempt in range(3):
            r = requests.post(f'https://generativelanguage.googleapis.com/v1beta/models/{m}:generateContent',
                              headers={'x-goog-api-key': KEY}, json=body, timeout=120)
            if r.status_code == 404: err = f'{m}: 404'; break
            if r.status_code in (429, 500, 503): err = f'{m}: {r.status_code}'; time.sleep(8 * (attempt + 1)); continue
            if r.status_code != 200: raise SystemExit(f'{m}: HTTP {r.status_code} {r.text[:300]}')
            j = r.json()
            try:
                part = j['candidates'][0]['content']['parts'][0]['inlineData']
            except Exception:
                raise SystemExit(f'{m}: no audio (maybe safety block): {json.dumps(j)[:400]}')
            pcm = np.frombuffer(pcm_bytes(base64.b64decode(part['data'])), dtype='<i2').astype(np.float32) / 32768
            print(f'  {m} ok', file=sys.stderr); return pcm
    raise SystemExit(f'TTS failed: {err}')
def trim(a, thr=0.012):
    idx = np.where(np.abs(a) > thr)[0]
    if len(idx) == 0: return a
    return a[max(0, idx[0] - int(.03 * SR)): idx[-1] + int(.06 * SR)]
def wwrite(path, a, sr=SR):
    with wave.open(path, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((np.clip(a, -1, 1) * 32767).astype('<i2').tobytes())
def wread(path):
    with wave.open(path) as w: return np.frombuffer(w.readframes(w.getnframes()), dtype='<i2').astype(np.float32) / 32768
def word_times(a, t0, words, li):
    """spread words over voiced regions of one line, weighting by letters and pauses after punctuation"""
    env = np.convolve(np.abs(a), np.ones(int(.02 * SR)) / int(.02 * SR), 'same'); voiced = env > 0.015
    w = [max(1, len(re.sub(r'[^A-Za-z0-9]', '', x))) + 1.5 + (3 if re.search(r'[.?!]$', x) else 1.5 if re.search(r'[,:;]$', x) else 0) for x in words]
    cum = np.cumsum([0] + w) / sum(w); vidx = np.where(voiced)[0]
    if len(vidx) < 2: vidx = np.arange(len(a))
    pos = lambda f: vidx[min(len(vidx) - 1, int(f * (len(vidx) - 1)))] / SR
    return [[x, round(t0 + pos(cum[i]), 3), round(t0 + pos(cum[i] + (cum[i + 1] - cum[i]) * .8), 3), li] for i, x in enumerate(words)]
def batch_split():
    """one API call for the whole reel (free tier allows ~10 requests/day), then cut into lines at the longest pauses"""
    # structured prompt: notes are NOT spoken; only the TRANSCRIPT is read (bracketed inline directions were read aloud on 7 Dec)
    notes = '\n'.join(f"Line {i+1}: {L.get('dir','natural')}" for i, L in enumerate(LINES))
    script = '\n\n'.join(L['text'] for L in LINES)
    raw = ("# AUDIO PROFILE\nNarrator of a fast, gripping Instagram tech reel for a young Indian audience. Firm, confident male storyteller.\n\n"
           "## DIRECTOR'S NOTES (do not read these aloud)\nClear English, brisk storytelling pace, real emotion. Pause about one second between lines.\n"
           f"{notes}\n\n## TRANSCRIPT (read only this, word for word)\n{script}")
    a = synth(None, None, raw); wwrite(f"{OUT}/take_raw.wav", a)
    env = np.convolve(np.abs(a), np.ones(int(.03 * SR)) / int(.03 * SR), 'same') < 0.01
    gaps, i = [], 0
    while i < len(env):
        if env[i]:
            j = i
            while j < len(env) and env[j]: j += 1
            if i > 0 and j < len(env): gaps.append((j - i, (i + j) // 2))
            i = j
        else: i += 1
    cuts = sorted(c for _, c in sorted(gaps, reverse=True)[:len(LINES) - 1])
    if len(cuts) < len(LINES) - 1: raise SystemExit('could not find a pause between every line; rerun or use PER_LINE=1')
    for k, seg in enumerate(np.split(a, cuts)): wwrite(f'{OUT}/lines/{k:02d}.wav', trim(seg))
if os.environ.get('PER_LINE') != '1' and not all(os.path.exists(f'{OUT}/lines/{i:02d}.wav') for i in range(len(LINES))):
    batch_split()
out, words, t = [], [], 0.15
out.append(np.zeros(int(t * SR)))
for i, L in enumerate(LINES):
    f = f'{OUT}/lines/{i:02d}.wav'
    if not os.path.exists(f):
        print(f'line {i}: {L["text"][:60]}', file=sys.stderr); wwrite(f, trim(synth(L['text'], L.get('dir', 'natural'))))
    a = wread(f); pk = np.max(np.abs(a)); a = a * (0.89 / pk) if pk > 0.89 else a
    words += word_times(a, t, L['text'].split(), i)
    out.append(a); t += len(a) / SR
    g = L.get('gap', GAP); out.append(np.zeros(int(g * SR))); t += g
wwrite(f'{OUT}/voice_raw.wav', np.concatenate(out))
json.dump(words, open(f'{OUT}/src/words.json', 'w'))
print(f'voice {t:.2f}s, {len(words)} words')
