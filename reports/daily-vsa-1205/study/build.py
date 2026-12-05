import pandas as pd, numpy as np, pickle
v=pd.read_pickle('v.pkl'); p=pd.read_pickle('p.pkl')
D=86400000
def welkin(x,j):
    w=x[j-19:j+1]; a=w.mean(); sd=w.std(); vv=x[j]
    if vv>a+4*sd: return 'W'
    if vv>a+3*sd: return 'M'
    if vv>a+2*sd: return 'O'
    if vv>a: return 'A'
    pr=x[j-1]
    return 'Y' if pr>0 and vv/pr>=1.25 else 'N'
out={}
for s,c in v.groupby('symbol'):
    f=c[c.market=='futures'].set_index('time_ms').t
    if len(f)<130: continue
    sp=c[c.market=='spot'].set_index('time_ms').t
    grid=np.arange(f.index.min(),f.index.max()+D,D)
    fv=f.reindex(grid).to_numpy(float)
    tot=fv+sp.reindex(grid).fillna(0).to_numpy(float)
    n=len(tot); col=np.array(['']*n,dtype=object); bad=np.cumsum(np.isnan(tot))
    for j in range(119,n):
        if bad[j]-(bad[j-120] if j>=120 else 0)>0: continue
        a=np.nanmean(tot[j-119:j+1]); col[j]='G' if tot[j]<a else welkin(tot,j)
    pr=p[p.symbol==s].set_index('time_ms')
    if pr.empty: continue
    df=pd.DataFrame({'vol':tot,'col':col},index=grid).join(pr[['open','high','low','close']],how='inner')
    df=df[df.col!='']
    if len(df)>30: out[s]=df
pickle.dump(out,open('daily.pkl','wb'))
print(len(out), sum(len(d) for d in out.values()))
