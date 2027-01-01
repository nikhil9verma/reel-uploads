import sys,os,numpy as np,sherpa_onnx
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from sil import rd,sil
M='/root/asr/sherpa-onnx-whisper-base.en/'
r=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=M+'base.en-encoder.int8.onnx',decoder=M+'base.en-decoder.int8.onnx',tokens=M+'base.en-tokens.txt',language='en',task='transcribe')
for p in sys.argv[1:]:
    a=rd(p);print(p[-9:]);c=[0]+[(s+e)/2 for s,e in sil(a,.2)]+[len(a)/24000]
    for x,y in zip(c,c[1:]):
        b=a[int(x*24000):int(y*24000)]
        b=np.concatenate([np.zeros(7200),b,np.zeros(12000)]).astype(np.float32)
        b=np.interp(np.arange(0,len(b),1.5),np.arange(len(b)),b).astype(np.float32);s=r.create_stream();s.accept_waveform(16000,b);r.decode_stream(s);print(' %.2f-%.2f'%(x,y),s.result.text)
