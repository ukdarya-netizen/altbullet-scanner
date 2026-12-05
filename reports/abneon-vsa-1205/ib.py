import pandas as pd, numpy as np
from feat import P1,V1,H
B=set('OMW'); START=pd.Timestamp('2026-07-15',tz='UTC').value//10**6
def sim_ib(a,i0,entry):
    end=a[i0,0]+120*H; st=entry*0.9; pk=entry; core=None; i=i0
    while i<len(a) and a[i,0]<end:
        t,o,h,l,c=a[i]
        if l<=st:
            px=min(st,o); r=(px/entry-1)*100
            return (0.5*core+0.5*r if core is not None else r)-0.1, ('stop' if core is None and st<entry else 'be/trail')
        if core is None and h>=entry*1.10: core=10.0
        pk=max(pk,h); p=(pk/entry-1)*100
        if p>=5: st=max(st,entry)
        if p>=30: st=max(st,entry*(1+(p-30)/100))
        i+=1
    r=(a[min(i,len(a))-1,4]/entry-1)*100
    return (0.5*core+0.5*r if core is not None else r)-0.1,'expired'
rows=[]
for s,(g,tot,col) in V1.items():
    a=P1.get(s)
    if a is None or s=='BTC-USDT' or s.startswith('NC'): continue
    idx={int(t):k for k,t in enumerate(g)}
    last=-1e18
    for i in range(2,len(a)-1):
        t=int(a[i,0])
        if t<START: continue
        ok=True; cols=[]
        for k in (2,1,0):
            b=a[i-k]; j=idx.get(int(b[0]))
            if j is None or col[j] is None or b[4]<=b[1] or col[j] not in B: ok=False; break
            cols.append(col[j])
        if not ok or cols[-1]!='W' or (a[i,4]/a[i,1]-1)*100<2: continue
        if t<last+72*H: continue
        pnl,how=sim_ib(a,i+1,a[i,4])
        rows.append((s,pd.Timestamp(t+H,unit='ms',tz='UTC'),pnl,how)); last=t
d=pd.DataFrame(rows,columns=['symbol','dt','pnl','how'])
d['per']=np.where(d.dt<pd.Timestamp('2026-10-01',tz='UTC'),'JulSep','OctDec')
d.to_pickle('ib_hist.pkl')
print(d.groupby('per').pnl.agg(['count','sum','mean']).round(2))
print(d.groupby(d.dt.dt.month).pnl.agg(['count','sum','mean']).round(2))
