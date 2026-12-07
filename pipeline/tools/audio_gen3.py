import numpy as np, wave
import sys
SCN=sys.argv[1] if len(sys.argv)>1 else 'scenes.json'
sr=48000;T=70;n=int(sr*T);rng=np.random.default_rng(1)
mus=np.zeros(n);fx=np.zeros(n)
def add(buf,t,sig):
    i=int(t*sr);j=min(n,i+len(sig));buf[i:j]+=sig[:j-i]
def env(L,a=0.005,r=None):
    t=np.arange(L)/sr;e=np.minimum(1,t/a);
    return e*np.exp(-t/(r or 0.2))
def whoosh(d=0.35,amp=0.25):
    L=int(d*sr);x=rng.standard_normal(L);t=np.arange(L)/L
    # sweeping one-pole lowpass
    y=np.zeros(L);a=0.0
    for k in range(L):
        c=0.02+0.5*np.sin(np.pi*t[k])**2;a+=c*(x[k]-a);y[k]=a
    return amp*y*np.sin(np.pi*t)**1.5
def thump(amp=0.9,f0=90):
    L=int(0.5*sr);t=np.arange(L)/sr;f=f0*np.exp(-t*6)+40
    s=np.sin(2*np.pi*np.cumsum(f)/sr)*np.exp(-t*7)
    s+=0.3*rng.standard_normal(L)*np.exp(-t*40)
    return amp*s
def pop(amp=0.18,f=900):
    L=int(0.08*sr);t=np.arange(L)/sr;return amp*np.sin(2*np.pi*f*t*(1+t*8))*np.exp(-t*50)
def tone(f,d,amp):
    L=int(d*sr);t=np.arange(L)/sr;s=sum(np.sin(2*np.pi*f*h*t)/h for h in (1,2,3));return amp*s*np.minimum(1,t/0.01)*np.exp(-t*2.2)
import json
J=json.load(open(SCN));T=J['total'];n=int(sr*T);mus=np.zeros(n);fx=np.zeros(n);A=J['acc']
cuts=[sc[0] for sc in J['scenes'][1:]]
w=whoosh(0.4,0.16)
for c in cuts: add(fx,c-0.12,w)
THUMPS=sys.argv[2].split(',') if len(sys.argv)>2 else []
for k,v in A.items():
    if k in THUMPS: add(fx,v,thump(0.55))
GAP=(-1,-1)
# music bed 100 bpm
bpm=100;beat=60/bpm;bassnotes=[55,55,65.4,49]
t_all=np.arange(n)/sr
for b in range(int(T/beat)+1):
    tb=b*beat
    if GAP[0]<=tb<GAP[1]: continue
    add(mus,tb,thump(0.35,70))
    if b%2==1: add(mus,tb,0.08*rng.standard_normal(int(0.05*sr))*np.exp(-np.arange(int(0.05*sr))/sr*60))
    f=bassnotes[(b//4)%4];Lb=int(beat*sr);tt=np.arange(Lb)/sr
    add(mus,tb,0.12*np.sign(np.sin(2*np.pi*f*tt))*np.exp(-tt*4)*0.6)
# pad
pad=0.04*(np.sin(2*np.pi*220*t_all)+np.sin(2*np.pi*277.2*t_all)+np.sin(2*np.pi*329.6*t_all))*(0.6+0.4*np.sin(2*np.pi*0.25*t_all))
lift=np.where(t_all>J['scenes'][-1][0],1.4,1.0);gap=np.where((t_all>GAP[0])&(t_all<GAP[1]),0.15,1.0)
mus=(mus+pad)*lift*gap
# simple lowpass smoothing for mus
mus=np.convolve(mus,np.ones(6)/6,'same')
fade=np.minimum(1,np.minimum(t_all/0.3,(T-t_all)/0.5))
mix=(mus*(0 if 'FXONLY' in __import__('os').environ else 0.8)+fx)*fade
mix=mix/np.max(np.abs(mix))*0.8
import os
OUT='fx.wav' if 'FXONLY' in os.environ else 'bed.wav'
st=np.stack([mix,mix],1)
with wave.open(OUT,'wb') as wf:
    wf.setnchannels(2);wf.setsampwidth(2);wf.setframerate(sr);wf.writeframes((st*32767).astype(np.int16).tobytes())
print('ok')
