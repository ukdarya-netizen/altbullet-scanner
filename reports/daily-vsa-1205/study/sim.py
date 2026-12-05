import pandas as pd, numpy as np, pickle, itertools
d=pickle.load(open('daily.pkl','rb'))
BR={'W','M','O'}
EXITS={
 'E1 красная белая':lambda c,g: c=='W' and not g,
 'E2 красная белая/фиол':lambda c,g: c in('W','M') and not g,
 'E3 красная бел/фиол/оранж':lambda c,g: c in BR and not g,
 'E4 любая белая':lambda c,g: c=='W',
 'E5 любая бел/фиол/оранж':lambda c,g: c in BR,
}
HOLD={'H14 14 дней':14,'H28 28 дней':28,'H56 56 дней':56,'H90 90 дней':90}
CAP=180
rows=[]
for s,df in d.items():
    o=df.open.to_numpy();h=df.high.to_numpy();l=df.low.to_numpy();cl=df.close.to_numpy()
    col=df.col.to_numpy();t=df.index.to_numpy();n=len(df)
    green=cl>=o; body=np.abs(cl-o)/o*100
    for i in range(20,n-1):
        c=col[i]
        if c not in BR: continue
        prevbr=[x for x in col[max(0,i-10):i] if x in BR]
        prevw=[x for x in col[max(0,i-10):i] if x=='W']
        base=dict(sym=s,t=t[i],col=c,green=bool(green[i]),body=body[i],
                  single=len(prevbr)==0, singleW=len(prevw)==0,
                  prev=col[i-1], prevgreen=bool(green[i-1]),
                  ch30=(cl[i]/cl[i-30]-1)*100 if i>=30 else np.nan,
                  entry=cl[i])
        for name,fn in EXITS.items():
            j=None
            for k in range(i+1,min(n,i+1+CAP)):
                if fn(col[k],green[k]): j=k;break
            closed=j is not None
            if j is None: j=min(n-1,i+CAP); closed = (i+CAP)<=n-1
            r=dict(base,exit=name,ret=(cl[j]/cl[i]-1)*100,days=j-i,closed=closed,
                   mae=(l[i+1:j+1].min()/cl[i]-1)*100,mfe=(h[i+1:j+1].max()/cl[i]-1)*100)
            rows.append(r)
        for name,H in HOLD.items():
            j=min(n-1,i+H)
            rows.append(dict(base,exit=name,ret=(cl[j]/cl[i]-1)*100,days=j-i,closed=(i+H)<=n-1,
                   mae=(l[i+1:j+1].min()/cl[i]-1)*100,mfe=(h[i+1:j+1].max()/cl[i]-1)*100))
R=pd.DataFrame(rows); R['date']=pd.to_datetime(R.t,unit='ms')
R.to_pickle('trades.pkl'); print(len(R), R.date.min(), R.date.max())
