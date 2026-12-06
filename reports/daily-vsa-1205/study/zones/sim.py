import pandas as pd, numpy as np
d=pd.read_csv('d.csv',header=None,names=['symbol','t','open','high','low','close','col']).fillna({'col':''})
ev=pd.read_csv('ev.csv')
G={s:g.reset_index(drop=True) for s,g in d.groupby('symbol')}
IDX={s:{t:i for i,t in enumerate(g.t)} for s,g in G.items()}
BR={'W','M','O'}
EXITS={'кр.белая':lambda c,g:c=='W' and not g,'кр.бел/фиол/ор':lambda c,g:c in BR and not g,'след. белая':lambda c,g:c=='W',
       '28д':None,'56д':None,'90д':None}
HOLD={'28д':28,'56д':56,'90д':90}
STOPS=['без стопа','под минимум свечи','под низ зоны','−15%','−25%']
rows=[]
for e in ev.itertuples():
    g=G[e.symbol]; i=IDX[e.symbol][e.t]; n=len(g)
    o=g.open.values;h=g.high.values;l=g.low.values;c=g.close.values;col=g.col.values;gr=c>=o
    green=e.close>=e.open
    single=not any(x in BR for x in col[max(0,i-10):i])
    ch30=(c[i]/c[i-30]-1)*100; rng60=(h[i-60:i].max()/l[i-60:i].min()-1)*100
    base=dict(symbol=e.symbol,t=e.t,col=e.col,kind=e.kind,green=green,single=single,ch30=ch30,rng60=rng60,body=abs(e.close-e.open)/e.open*100)
    entry=c[i]
    for sn in STOPS:
        if sn=='без стопа': sp=0
        elif sn=='под минимум свечи': sp=l[i]*0.99
        elif sn=='под низ зоны':
            if e.kind=='none' or not np.isfinite(e.bottom): continue
            sp=e.bottom*0.99
        elif sn=='−15%': sp=entry*0.85
        else: sp=entry*0.75
        if sp>=entry: continue
        for xn,f in EXITS.items():
            H=HOLD.get(xn,180); end=min(n-1,i+H); closed=i+H<=n-1
            ex=None; how=None
            for k in range(i+1,end+1):
                if sp>0 and l[k]<=sp: ex=min(sp,o[k]); how='стоп'; break
                if f is not None and f(col[k],gr[k]): ex=c[k]; how='выход'; break
            if ex is None:
                if f is not None and not closed: continue
                if f is None and not closed: continue
                ex=c[end]; how='время'; k=end
            rows.append(dict(base,stop=sn,exit=xn,stoppct=(sp/entry-1)*100 if sp>0 else np.nan,ret=(ex/entry-1)*100,days=k-i,how=how,
                             mae=(l[i+1:k+1].min()/entry-1)*100))
R=pd.DataFrame(rows); R['date']=pd.to_datetime(R.t,unit='ms'); R.to_pickle('R.pkl'); print(len(R))
