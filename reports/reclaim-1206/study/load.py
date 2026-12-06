import pandas as pd, numpy as np, pickle
R='/home/claude/altbullet-scanner/reports/'
H=3600_000; H4=4*H; D=86400_000
tail=pd.read_csv(R+'reclaim-1206/bingx_tail.csv.gz')
bx=pd.read_csv(R+'stealth-vsa-1205/bingx.csv.gz')
h1=pd.concat([pd.read_csv(R+'ar4h-vsa-1204/bingx_1h.csv.gz'),bx[bx.interval=='1h'].drop(columns='interval'),tail[tail.interval=='1h'].drop(columns='interval')])
h4=pd.concat([pd.read_csv('/home/claude/stl2/h4all.csv',header=None,names=['symbol','time_ms','open','high','low','close','volume']),bx[bx.interval=='4h'].drop(columns='interval'),tail[tail.interval=='4h'].drop(columns='interval')])
d1=pd.concat([pd.read_csv('/home/claude/stl2/d1.csv',header=None,names=['symbol','interval','time_ms','open','high','low','close','volume']).drop(columns='interval'),bx[bx.interval=='1d'].drop(columns='interval'),tail[tail.interval=='1d'].drop(columns='interval')])
def arr(df):
    df=df.drop_duplicates(['symbol','time_ms'],keep='last').sort_values(['symbol','time_ms'])
    return {s:g[['time_ms','open','high','low','close']].to_numpy(float) for s,g in df.groupby('symbol')}
P1,P4,PD=arr(h1),arr(h4),arr(d1)
cgt=pd.read_csv(R+'reclaim-1206/coinglass_tail.csv.gz')
ex=pd.read_csv(R+'stealth-vsa-1205/coinglass_extra.csv.gz')
c1=pd.concat([pd.read_csv(R+'lc-vsa-1204/coinglass_1h.csv.gz'),ex[ex.interval=='1h'].drop(columns='interval'),cgt[cgt.interval=='1h'].drop(columns='interval')])
c4=pd.concat([pd.read_csv(R+'ar4h-vsa-1204/coinglass_4h.csv.gz'),ex[ex.interval=='4h'].drop(columns='interval'),cgt[cgt.interval=='4h'].drop(columns='interval')])
def welkin(vol,j):
    x=vol[j-19:j+1]; avg=x.mean(); sd=x.std(); v=vol[j]
    if v>avg+4*sd: return 'W'
    if v>avg+3*sd: return 'M'
    if v>avg+2*sd: return 'O'
    if v>avg: return 'A'
    p=vol[j-1]; return 'Y' if p>0 and v/p>=1.25 else 'N'
def build(cg,step):
    cg=cg.copy(); cg['v']=cg.buy+cg.sell; cg=cg.drop_duplicates(['symbol','market','time_ms'],keep='last')
    res={}
    for s,c in cg.groupby('symbol'):
        f=c[c.market=='futures'].set_index('time_ms').v
        if f.empty: continue
        sp=c[c.market=='spot'].set_index('time_ms').v
        grid=np.arange(f.index.min(),f.index.max()+step,step)
        fv=f.reindex(grid).to_numpy(float).copy(); fv[fv<=0]=np.nan
        tot=fv+sp.reindex(grid).fillna(0).to_numpy(float)
        col=np.array(['']*len(grid),dtype=object); bad=np.cumsum(np.isnan(tot))
        for j in range(119,len(grid)):
            if bad[j]-(bad[j-120] if j>=120 else 0)>0: continue
            a=tot[j-119:j+1].mean(); col[j]='G' if tot[j]<a else welkin(tot,j)
        res[s]=(grid,col)
    return res
V1=build(c1,H); V4=build(c4,H4)
pickle.dump((P1,P4,PD,V1,V4),open('data.pkl','wb'))
for n,P in [('1h',P1),('4h',P4),('1d',PD)]:
    mx=max(a[-1,0] for a in P.values()); print(n,len(P),pd.to_datetime(mx,unit='ms'))
print(len(V1),len(V4), pd.to_datetime(max(g[-1] for g,c in V1.values()),unit='ms'))
