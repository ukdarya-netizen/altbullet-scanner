import pandas as pd, numpy as np
from feat import P1,P4,V4,H,H4,D,simulate
z=pd.read_csv('zones_daily.csv'); Z={k:g[['bottom','top','count']].to_numpy() for k,g in z.groupby(['symbol','day'])}
START=pd.Timestamp('2026-07-15',tz='UTC').value//10**6
def first(a,i0,e):
    for k in range(i0,min(i0+120,len(a))):
        if a[k,3]<=e*0.9: return 'down'
        if a[k,2]>=e*1.1: return 'up'
    return 'none'
rows=[]
for s,a4 in P4.items():
    if s not in V4 or s not in P1 or s.startswith('NC') or s=='BTC-USDT': continue
    g,tot,col=V4[s]; idx={int(t):k for k,t in enumerate(g)}; a1=P1[s]; last=-1e18
    for i in range(1,len(a4)):
        t=int(a4[i,0]); o,h,l,c=a4[i,1:5]
        if t<START or c<=o: continue
        j=idx.get(t)
        if j is None or col[j]!='W': continue
        zz=Z.get((s,((t+H4)//D)*D))
        if zz is None: continue
        hit=[(b,tp,n) for b,tp,n in zz if l<=tp*1.02 and c>=b and c<=tp*1.05]
        if not hit or t<last+24*H: continue
        b,tp,n=max(hit,key=lambda x:x[1])
        i0=np.searchsorted(a1[:,0],t+H4)
        if i0>=len(a1)-1: continue
        o_=simulate(s,t+H4,c,b)
        if o_ is None or o_['how']=='open': continue
        last=t
        rows.append(dict(sym=s,t=t,body=(c/o-1)*100,brel=(c-o)/(h-l) if h>l else np.nan,uw=(h-c)/(h-l) if h>l else np.nan,lw=(o-l)/(h-l) if h>l else np.nan,sweep=l<b,cnt=n,first=first(a1,i0,c),**o_))
d=pd.DataFrame(rows); d['dt']=pd.to_datetime(d.t+H4,unit='ms',utc=True)
d['per']=np.where(d.dt<pd.Timestamp('2026-10-01',tz='UTC'),'июль–сент','окт–дек')
d.to_pickle('w4.pkl')
def S(x): return pd.Series({'n':len(x),'ср':x.pnl.mean(),'сумма':x.pnl.sum(),'+10 раньше':(x['first']=='up').mean()*100,'−10 раньше':(x['first']=='down').mean()*100,'пик≥20%':(x.peak>=20).mean()*100,'стоп/отм%':x.how.isin(['stop','cancel']).mean()*100})
for name,m in [('все белые зелёные 4ч в зоне',d.body>=0),('тело ≤1%',d.body<=1),('тело ≤2%',d.body<=2),('тело ≤3%',d.body<=3),('тело 3–6%',(d.body>3)&(d.body<=6)),('тело >6%',d.body>6),('тело ≤ половины размаха',d.brel<=0.5),('тело ≤ трети размаха',d.brel<=0.33),('тело ≤2% и нижняя тень ≥ трети',(d.body<=2)&(d.lw>=0.33)),('тело ≤2%, с проколом под зону',(d.body<=2)&d.sweep)]:
    print('==',name); print(d[m].groupby('per').apply(S).round(2).to_string())
