import pandas as pd, numpy as np
from feat import P1,P4,V1,V4,H,H4,D,simulate
z=pd.read_csv('zones_daily.csv'); Z={k:g[['bottom','top','count']].to_numpy() for k,g in z.groupby(['symbol','day'])}
START=pd.Timestamp('2026-07-15',tz='UTC').value//10**6
def first(a,i0,e):
    for k in range(i0,min(i0+120,len(a))):
        if a[k,3]<=e*0.9: return 'down'
        if a[k,2]>=e*1.1: return 'up'
    return 'none'
def bucket(b,tf):
    edges=[1,2,3,6] if tf=='4h' else [0.5,1,2,4]
    for e in edges:
        if b<=e: return f'≤{e}%'
    return f'>{edges[-1]}%'
rows=[]
for tf,P,V,step in [('4h',P4,V4,H4),('1h',P1,V1,H)]:
    for s,a in P.items():
        if s not in V or s not in P1 or s.startswith('NC') or s=='BTC-USDT': continue
        g,tot,col=V[s]; idx={int(t):k for k,t in enumerate(g)}; a1=P1[s]; last={}
        prev=None
        for i in range(1,len(a)):
            t=int(a[i,0]); o,h,l,c=a[i,1:5]
            j=idx.get(t); cl=col[j] if j is not None else None
            pj=idx.get(int(a[i-1,0])); pcl=col[pj] if pj is not None else None
            if t<START or cl is None: continue
            zz=Z.get((s,((t+step)//D)*D))
            if zz is None: continue
            hit=[(b,tp) for b,tp,n in zz if l<=tp*1.02 and c>=b and c<=tp*1.05]
            if not hit: continue
            b,tp=max(hit,key=lambda x:x[1])
            d='+' if c>o else '-'
            body=abs(c/o-1)*100
            ccat={'W':'белая','M':'фиол','O':'оранж','A':'синяя','Y':'жёлтая','N':'серая'}[cl]
            keys=[f'{tf} {ccat} {"зел" if d=="+" else "крас"} тело {bucket(body,tf)}']
            if pcl in ('O','M','W') and a[i-1,4]<a[i-1,1] and cl=='W' and d=='+' and body<=(3 if tf=='4h' else 1):
                keys.append(f'{tf} яркая красная → белая зел маленькая')
            if pcl in ('O','M','W') and a[i-1,4]<a[i-1,1] and cl in ('O','M','W') and d=='+':
                keys.append(f'{tf} яркая красная → яркая зелёная')
            todo=[k for k in keys if t>=last.get(k,-1e18)+24*H]
            if not todo: continue
            i0=np.searchsorted(a1[:,0],t+step)
            if i0>=len(a1)-1: continue
            r=simulate(s,t+step,c,b)
            if r is None or r['how']=='open': continue
            f=first(a1,i0,c)
            for k in todo:
                last[k]=t; rows.append((k,s,t,r['pnl'],r['peak'],r['how'],f))
d=pd.DataFrame(rows,columns=['var','sym','t','pnl','peak','how','first'])
d['per']=np.where(pd.to_datetime(d.t,unit='ms',utc=True)<pd.Timestamp('2026-10-01',tz='UTC'),'A','B')
d.to_pickle('sup_all.pkl')
g=d.groupby(['var','per']).agg(n=('pnl','size'),avg=('pnl','mean'),up=('first',lambda x:(x=='up').mean()*100),dn=('first',lambda x:(x=='down').mean()*100)).unstack()
g.columns=[f'{a}_{b}' for a,b in g.columns]
g=g.fillna(0); g['min']=g[['avg_A','avg_B']].min(axis=1)
q=g[(g.n_A>=40)&(g.n_B>=20)].sort_values('min',ascending=False)
pd.set_option('display.width',250)
print(len(g),len(q)); print(q.round(2).head(30).to_string())
