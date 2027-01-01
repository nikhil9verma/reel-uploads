import wave,sys,numpy as np
def rd(p):
    with wave.open(p) as w: return np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(np.float32)/32768
def sil(a,mn=.1,thr=.01):
    sr=24000;e=np.convolve(np.abs(a),np.ones(720)/720,'same')<thr;o=[];i=0
    while i<len(e):
        if e[i]:
            j=i
            while j<len(e) and e[j]:j+=1
            if j-i>mn*sr:o.append((round(i/sr,2),round(j/sr,2)))
            i=j
        else:i+=1
    return o
if __name__=='__main__':
    for p in sys.argv[1:]:
        a=rd(p);print(p.split('b/')[1],round(len(a)/24000,2),sil(a))
