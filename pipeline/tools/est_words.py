# rough word timings from lines.json (for building scenes before the real voice exists)
import json,re,sys
L=json.load(open(sys.argv[1]));t=0.15;out=[]
for li,l in enumerate(L):
    for w in l['text'].split():
        c=re.sub(r'[^A-Za-z0-9]','',w);d=0.11+0.05*len(c)
        out.append([w,round(t,3),round(t+d,3),li]);t+=d+0.03
        if re.search(r'[.?!]$',w):t+=0.28
        elif re.search(r'[,:;]$',w):t+=0.12
    t+=0.32
json.dump(out,open(sys.argv[2],'w'));print(len(out),round(t,2))
