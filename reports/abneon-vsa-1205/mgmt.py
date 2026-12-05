import pandas as pd, numpy as np
from feat import P1,P4,bar,H,H4
h=pd.read_pickle('hist2.pkl')
def sim(s,t0,entry,bottom,stop=8,be=10,trail_from=20,trail=20,tp=None,cancel=True):
    a=P1.get(s); i=np.searchsorted(a[:,0],t0); end=t0+96*H
    st=entry*(1-stop/100); pk=entry; last=None
    while i<len(a) and a[i,0]<end:
        t,o,hh,l,c=a[i]; last=c
        if l<=st: return (min(st,o)/entry-1)*100-0.1
        if tp and hh>=entry*(1+tp/100): return tp-0.1
        pk=max(pk,hh); p=(pk/entry-1)*100
        if be and p>=be: st=max(st,entry)
        if p>=trail_from: st=max(st,entry*(1+(p-trail)/100))
        if cancel and (t+H)%H4==0:
            b4=bar(P4,s,t+H-H4)
            if b4 is not None and b4[4]<bottom: return (c/entry-1)*100-0.1
        i+=1
    return (last/entry-1)*100-0.1
V={'current':{},'tp5':dict(tp=5),'tp8':dict(tp=8),'tp10':dict(tp=10),'tp15':dict(tp=15),'be5':dict(be=5),'be5_tp10':dict(be=5,tp=10),'stop5':dict(stop=5),'stop12':dict(stop=12),'stop5_tp10':dict(stop=5,tp=10),'nocancel':dict(cancel=False),'trail10at10':dict(trail_from=10,trail=10)}
out={}
for k,p in V.items():
    out[k]=[sim(r.symbol,r.entryTime+H,r.entry,r.bottom,**p) for r in h.itertuples()]
R=pd.DataFrame(out); R['per']=h.per.values; R['m']=h.dt.dt.month.values
print(R.groupby('per')[list(V)].mean().round(2).T)
print(R.groupby('m')[list(V)].sum().round(0).T)
R.to_pickle('mgmt.pkl')
