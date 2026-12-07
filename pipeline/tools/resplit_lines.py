#!/usr/bin/env python3
"""Re-split a clean one-request voice take into lines by speech recognition (when silence-based cuts land in the wrong places).
usage: cp BUILD/lines/*.wav BUILD/lines_orig/; SIL=.06 python3 -I resplit_lines.py lines.json BUILD_DIR   then rerun asr_verify.py"""
import sys, os, json, re, wave, numpy as np
LJ, B = sys.argv[1], sys.argv[2]
L = json.load(open(LJ)); SR=24000
M=os.path.expanduser('~/asr/sherpa-onnx-whisper-base.en/')
import sherpa_onnx
rec=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=M+'base.en-encoder.int8.onnx',decoder=M+'base.en-decoder.int8.onnx',tokens=M+'base.en-tokens.txt',language='en',task='transcribe')
def rd(p):
    with wave.open(p) as w: return np.frombuffer(w.readframes(w.getnframes()),dtype='<i2').astype(np.float32)/32768
def wr(p,a):
    with wave.open(p,'wb') as w: w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(a,-1,1)*32767).astype('<i2').tobytes())
def asr(a):
    s=rec.create_stream(); s.accept_waveform(SR,a); rec.decode_stream(s); return s.result.text
NW={'0':'zero','1':'one','2':'two','3':'three','4':'four','5':'five','6':'six','7':'seven','8':'eight','9':'nine'}
def norm(t):
    t=re.sub(r'(\d+)(st|nd|rd|th)\b',r'\1',t)
    t=t.lower().replace('%',' percent').replace('$','').replace('-',' ')
    t=re.sub(r'(\d+)(st|nd|rd|th)\b',r'\1',t)
    NUMW=set('zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty thirty forty fifty sixty seventy eighty ninety hundred thousand million billion and percent th fourth ninth'.split())
    return [w for w in re.sub(r'[^a-z ]',' ',t).split() if w not in NUMW]
a=np.concatenate([rd(f'{B}/lines_orig/{i:02d}.wav') if os.path.exists(f'{B}/lines_orig/{i:02d}.wav') else rd(f'{B}/lines/{i:02d}.wav') for i in range(len(L))] if os.path.exists(f'{B}/lines_orig') else [])
env=np.convolve(np.abs(a),np.ones(int(.03*SR))/int(.03*SR),'same')<0.01
segs=[];start=None;sil=0
for k,v in enumerate(env):
    if not v:
        if start is None: start=k
        sil=0;last=k
    else:
        if start is not None:
            sil+=1
            if sil>=int(float(os.environ.get("SIL",".10"))*SR): segs.append((start,last));start=None;sil=0
if start is not None: segs.append((start,last))
S=[];owner=[]
for i,l in enumerate(L):
    w=norm(l['text']); S+=w; owner+=[i]*len(w)
def lcs(x,y):
    D=np.zeros((len(x)+1,len(y)+1),int)
    for i in range(1,len(x)+1):
        for j in range(1,len(y)+1): D[i,j]=D[i-1,j-1]+1 if x[i-1]==y[j-1] else max(D[i-1,j],D[i,j-1])
    # end position in y of best alignment
    best=max(range(len(y)+1),key=lambda j:(D[len(x),j],-j))
    return D[len(x),best],best
segown=[]; p=0; per={i:[] for i in range(len(L))}
for s,e in segs:
    txt=asr(a[s:e]); h=norm(txt)
    if not h: continue
    win=S[p:p+len(h)+3]
    m,end=lcs(h,win)
    # require match to start at the pointer (first match within first 2 words)
    ok = True
    # owner = line of the first word of this segment that matches at/after pointer
    first=next((j for j,w in enumerate(win) if w in h),0)
    ln=owner[min(p+first,len(S)-1)]; segown.append((s,e,ln)); p+= end if m>0 else len(h)
    print(ln, p, txt)
segown.sort()
cuts=[]
for k in range(len(L)-1):
    ends=[e for (st,e,ln) in segown if ln==k]; starts=[st for (st,e,ln) in segown if ln==k+1]
    if not ends or not starts: print('MISSING boundary',k); sys.exit(1)
    cuts.append((max(ends)+min(starts))//2)
def trim(x,thr=0.012):
    idx=np.where(np.abs(x)>thr)[0]
    return x if len(idx)==0 else x[max(0,idx[0]-int(.03*SR)):idx[-1]+int(.06*SR)]
for k,seg in enumerate(np.split(a,cuts)): wr(f'{B}/lines/{k:02d}.wav',trim(seg))
print('cuts ok')
