#!/usr/bin/env python3
"""Shorten long pauses inside each voiced line (keeps max MAXP seconds). usage: MAXP=.28 squeeze_pauses.py BUILD_DIR"""
import sys,glob,os,wave,numpy as np
SR=24000;M=int(float(os.environ.get('MAXP','.28'))*SR)
for f in sorted(glob.glob(sys.argv[1]+'/lines/*.wav')):
    with wave.open(f) as w:a=np.frombuffer(w.readframes(w.getnframes()),'<i2').copy()
    q=np.convolve(np.abs(a/32768),np.ones(720)/720,'same')<.008
    d=np.diff(np.concatenate([[0],q.astype(int),[0]]));out=[];p=0
    for s,e in zip(np.where(d==1)[0],np.where(d==-1)[0]):
        if e-s>M and s>0 and e<len(a):
            x=a[p:s+M//2].astype(float);y=a[e-M//2:].astype(float);n=120;x[-n:]*=np.linspace(1,0,n);a[e-M//2:e-M//2+n]=(y[:n]*np.linspace(0,1,n)).astype('<i2')
            out.append(x);p=e-M//2
    out.append(a[p:]);o=np.concatenate(out)
    with wave.open(f,'wb') as w:w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes(o.astype('<i2').tobytes())
