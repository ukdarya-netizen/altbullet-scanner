import pandas as pd, numpy as np
import feat
from feat import PD,VD,V4,simulate,H,H4,D
def welk(x,j):
    w=x[j-19:j+1]; a=w.mean(); sd=w.std(); v=x[j]
    if np.isnan(w).any(): return None
    if v>a+4*sd: return 'W'
    if v>a+3*sd: return 'M'
    if v>a+2*sd: return 'O'
    if v>a: return 'A'
    p=x[j-1]; return 'Y' if p>0 and v/p>=1.25 else 'N'
z=pd.read_csv('zones_daily.csv')
Z={k:g[['bottom','top','count']].to_numpy() for k,g in z.groupby(['symbol','day'])}
rows=[]
for s,a in PD.items():
    if s not in VD: continue
    g,tot,col=VD[s]
    for i in range(1,len(a)):
        t=int(a[i,0]); zz=Z.get((s,t))
        if zz is None: continue
        o,hh,l,c=a[i,1:]; pc=a[i-1,4]
        for bot,top,cnt in zz:
            if pc>top and l<=top*1.02 and c>=bot and o>=bot:
                j=(t-g[0])//D
                lc=col[j] if 0<=j<len(g) and g[j]==t else None
                wc=welk(tot,j) if 0<=j<len(g) and g[j]==t and j>=20 else None
                v120=tot[j]/np.nanmean(tot[max(0,j-119):j+1]) if 0<=j<len(g) and g[j]==t else np.nan
                rows.append(dict(symbol=s,day=t,bottom=bot,top=top,count=cnt,o=o,h=hh,l=l,c=c,green=c>=o,lucy=lc,welk=wc,v120=v120,
                    closepos=(c-l)/(hh-l) if hh>l else np.nan, depth=(top-l)/(top-bot) if top>bot else np.nan, close_vs_top=(c/top-1)*100))
                break
d=pd.DataFrame(rows).sort_values(['symbol','day']).reset_index(drop=True)
res=[simulate(r.symbol,r.day+D,r.c,r.bottom) for r in d.itertuples()]
d['pnl']=[x['pnl'] if x else np.nan for x in res]; d['how']=[x['how'] if x else None for x in res]; d['tx']=[x['tx'] if x else np.nan for x in res]
d=d.dropna(subset=['pnl'])
keep=[];last={}
for r in d.itertuples():
    if r.day+D<last.get(r.symbol,0): keep.append(False); continue
    keep.append(True); last[r.symbol]=r.tx
d['taken']=keep; d['dt']=pd.to_datetime(d.day+D,unit='ms',utc=True)
d.to_pickle('daily.pkl'); print(len(d),d.taken.sum())
x=d[d.taken&(d.how!='open')]
x=x.assign(per=np.where(x.dt<pd.Timestamp('2026-10-01',tz='UTC'),'JulSep','OctDec'))
def summ(y): return pd.Series({'n':len(y),'avg':y.pnl.mean(),'stop%':(y.how=='stop').mean()*100,'good%':(y.pnl>=8).mean()*100,'nA':(y.per=='JulSep').sum(),'avgA':y[y.per=='JulSep'].pnl.mean(),'nB':(y.per=='OctDec').sum(),'avgB':y[y.per=='OctDec'].pnl.mean()})
print(summ(x).round(2).to_dict())
print('Lucy colour of the touch day'); print(x.groupby(x.lucy.astype(str)+np.where(x.green,'+','-')).apply(summ).round(2).to_string())
print('Welkin-20 colour of the touch day'); print(x.groupby(x.welk.astype(str)+np.where(x.green,'+','-')).apply(summ).round(2).to_string())
print('volume vs 120d avg'); print(x.groupby(pd.cut(x.v120,[0,0.8,1,1.3,1.7,2.5,100])).apply(summ).round(2).to_string())
print('close position'); print(x.groupby(pd.cut(x.closepos,[0,0.3,0.5,0.7,0.85,1])).apply(summ).round(2).to_string())
