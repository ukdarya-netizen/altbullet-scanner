import pandas as pd, numpy as np, pickle
H=3600_000; H4=4*H; D=86400_000
P1,P4,PD,V1,V4=pickle.load(open('data.pkl','rb'))
Z=pd.read_csv('zones.csv'); ZD={(s,d):g[['bottom','top','count']].to_numpy() for (s,d),g in Z.groupby(['symbol','day'])}
RANK={'W':3,'M':2,'O':1}
def colat(V,s,t,step):
    if s not in V: return ''
    g,c=V[s]; j=(t-g[0])//step
    return c[int(j)] if 0<=j<len(g) else ''
START=pd.Timestamp('2026-07-01').value//10**6
rows=[]
for s,a in P4.items():
    if s in('BTC-USDT',) or s.startswith('NC'): continue
    A1=P1.get(s)
    if A1 is None: continue
    t=a[:,0];o=a[:,1];h=a[:,2];l=a[:,3];c=a[:,4];n=len(a)
    last={}
    for k in range(1,n):
        if t[k]<START: continue
        zs=ZD.get((s,(int(t[k])//D)*D))
        if zs is None: continue
        for b,top,cnt in zs:
            key=round(b,10)
            if key in last and t[k]-last[key]<3*D: continue
            typ=None;r=None
            if c[k]<b and c[k-1]>=b:
                for q in range(k+1,min(n,k+13)):
                    if c[q]>=b: typ='закрытие под зоной';r=q;break
            elif l[k]<b*0.97 and c[k]>=b and o[k]>=b:
                typ='тень под зону';r=k
            if typ is None: continue
            last[key]=t[k]
            low=l[k:r+1].min()
            # 1h path from sweep start
            i0=np.searchsorted(A1[:,0],t[k]); i1=np.searchsorted(A1[:,0],t[r]+H4)
            seg=A1[i0:i0+60]
            # E2: first 1h close>=b after a 1h close<b
            e2=None;below=False
            for x in seg:
                if x[4]<b: below=True
                elif below: e2=x;break
            if typ=='тень под зону': e2=None
            # E3: first bright green 1h close>=b, from sweep start within 48h
            e3=None;mx1=''
            for x in A1[i0:i0+48]:
                cl=colat(V1,s,int(x[0]),H)
                if cl in RANK and (mx1=='' or RANK[cl]>RANK.get(mx1,0)): mx1=cl
                if cl in RANK and x[4]>x[1] and x[4]>=b: e3=x;break
            e4=None
            for q in range(k,min(n,k+13)):
                cl=colat(V4,s,int(t[q]),H4)
                if cl in RANK and c[q]>o[q] and c[q]>=b: e4=q;break
            # max 1h colour during sweep..reclaim
            mxs=''
            for x in A1[i0:i1]:
                cl=colat(V1,s,int(x[0]),H)
                if cl in RANK and RANK[cl]>RANK.get(mxs,0): mxs=cl
            rows.append(dict(symbol=s,sweep_t=int(t[k]),reclaim_t=int(t[r]),typ=typ,bottom=b,top=top,count=int(cnt),sweep_low=low,
                depth=(low/b-1)*100,bars_below=r-k,col4_sweep=colat(V4,s,int(t[k]),H4),col4_reclaim=colat(V4,s,int(t[r]),H4),
                col1_max=mxs,reclaim_close=c[r],reclaim_body=(c[r]/o[r]-1)*100,
                e1_t=int(t[r])+H4,e1=c[r],
                e2_t=int(e2[0])+H if e2 is not None else None,e2=e2[4] if e2 is not None else None,
                e3_t=int(e3[0])+H if e3 is not None else None,e3=e3[4] if e3 is not None else None,
                e4_t=int(t[e4])+H4 if e4 is not None else None,e4=c[e4] if e4 is not None else None))
E=pd.DataFrame(rows); E.to_pickle('ev.pkl'); print(len(E)); print(E.typ.value_counts())
for s in ['POWER-USDT','AVAAI-USDT','STRK-USDT','FHE-USDT']:
    x=E[(E.symbol==s)&(E.sweep_t>pd.Timestamp('2026-12-01').value//10**6)]
    print(s); print(x[['sweep_t','typ','bottom','top','depth','bars_below','col4_sweep','col4_reclaim','col1_max','e1','e2','e3','e4']].assign(sweep_t=pd.to_datetime(x.sweep_t,unit='ms')).round(5).to_string())
