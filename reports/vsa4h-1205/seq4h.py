import pandas as pd, numpy as np
from feat import P1,P4,V4,H,H4
B=set('OMW'); RU={'W':'белая','M':'фиол','O':'оранж','A':'синяя','Y':'жёлтая','N':'серая'}
def ib_sim(a,i0,e):
    end=a[i0,0]+120*H; st=e*0.9; pk=e; got=None; i=i0; first=None; lo=e
    while i<len(a) and a[i,0]<end:
        t,o,h,l,c=a[i]
        if first is None:
            if l<=e*0.9: first='−10% раньше +10%'
            elif h>=e*1.1: first='+10% раньше −10%'
        lo=min(lo,l)
        if l<=st and got is None or (got is not None and l<=st):
            r=(min(st,o)/e-1)*100; res=(0.5*got+0.5*r) if got is not None else r
            # continue scanning for peak/first within window for reporting
            pnl=res; break
        if got is None and h>=e*1.10: got=10.0; st=max(st,e)
        pk=max(pk,h); p=(pk/e-1)*100
        if p>=20: st=max(st,e*(1+(p-20)/100))
        i+=1
    else:
        if i>=len(a) and a[-1,0]+H<end: return None
        r=(a[i-1,4]/e-1)*100; pnl=(0.5*got+0.5*r) if got is not None else r
    j=np.searchsorted(a[:,0],end); w=a[i0:j]
    if len(w)==0: return None
    if first is None: first='за 5 дней ни +10%, ни −10%'
    return dict(peak=(w[:,2].max()/e-1)*100, low=(w[:,3].min()/e-1)*100, endp=(w[-1,4]/e-1)*100, pnl=pnl-0.1, first=first)
V={'2 ярких зелёных':lambda c,d:all(x in B for x in c[-2:]) and d[-2:]=='++',
 '2 ярких зелёных, вторая белая':lambda c,d:c[-2] in B and c[-1]=='W' and d[-2:]=='++',
 '3 ярких зелёных':lambda c,d:all(x in B for x in c) and d=='+++',
 '3 ярких зелёных, последняя белая':lambda c,d:all(x in B for x in c[:2]) and c[2]=='W' and d=='+++',
 'яркая красная → яркая зелёная':lambda c,d:c[-2] in B and c[-1] in B and d[-2:]=='-+',
 'белая красная → зелёная':lambda c,d:c[-2]=='W' and d[-2:]=='-+',
 '2 ярких красных → зелёная':lambda c,d:c[0] in B and c[1] in B and d=='--+'}
START=pd.Timestamp('2026-07-15',tz='UTC').value//10**6
rows=[]
for s,a4 in P4.items():
    if s not in V4 or s not in P1 or s.startswith('NC') or s=='BTC-USDT': continue
    g,tot,col=V4[s]; idx={int(t):k for k,t in enumerate(g)}; a1=P1[s]; last={}
    for i in range(2,len(a4)):
        t=int(a4[i,0])
        if t<START: continue
        cs=[];ds=''
        ok=True
        for k in (2,1,0):
            j=idx.get(int(a4[i-k,0]))
            if j is None or col[j] is None: ok=False;break
            cs.append(col[j]); ds+='+' if a4[i-k,4]>a4[i-k,1] else '-'
        if not ok: continue
        for n,f in V.items():
            if not f(cs,ds): continue
            if t<last.get(n,-1e18)+24*H: continue
            i0=np.searchsorted(a1[:,0],t+H4)
            if i0>=len(a1): continue
            r=ib_sim(a1,i0,a4[i,4])
            if r is None: continue
            last[n]=t
            k0=3 if n.startswith('3') or n.startswith('2 ярких красных') else 2
            rows.append(dict(var=n,sym=s.replace('-USDT',''),t0=int(a4[i-k0+1,0]),t=t,entry=a4[i,4],cols=' → '.join(RU.get(x,x)+(' зел' if d=='+' else ' крас') for x,d in zip(cs[-k0:],ds[-k0:])),**r))
d=pd.DataFrame(rows)
d['dt']=pd.to_datetime(d.t+H4,unit='ms',utc=True)
d['per']=np.where(d.dt<pd.Timestamp('2026-10-01',tz='UTC'),'июль–сент','окт–дек')
d.to_pickle('seq4h.pkl')
S=d.groupby(['var','per']).agg(n=('pnl','size'),avg=('pnl','mean'),sum=('pnl','sum'),up=('first',lambda x:(x.str.startswith('+')).mean()*100),dn=('first',lambda x:(x.str.startswith('−')).mean()*100)).round(2)
print(S.to_string()); print(len(d), d.dt.min(), d.dt.max())
