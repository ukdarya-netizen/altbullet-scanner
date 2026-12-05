import pandas as pd, numpy as np, pickle
R=pd.read_pickle('trades.pkl'); R=R[R.closed]
d=pickle.load(open('daily.pkl','rb'))
# market regime: equal-weight alt index 60d change at entry date
ret=pd.concat({s:df.close.pct_change() for s,df in d.items()},axis=1)
ret.index=pd.to_datetime(ret.index,unit='ms')
idx=(1+ret.mean(axis=1).fillna(0)).cumprod()
reg=(idx/idx.shift(60)-1)
R['mkt']=R.date.map(reg)
R['regime']=np.where(R.mkt>0,'рост','падение')
R['yr']=R.date.dt.year
R['bb']=pd.cut(R.body,[-1,3,10,1e9],labels=['тело≤3','3–10','>10'])
def st(g):
    return pd.Series(dict(n=len(g),avg=g.ret.mean(),win=(g.ret>0).mean()*100,p10=g.ret.quantile(.1),p90=g.ret.quantile(.9),
        mae=g.mae.mean(),mae_p10=g.mae.quantile(.1),days=g.days.mean()))
pd.set_option('display.width',250); pd.set_option('display.max_rows',500)
print(R.groupby('yr').size())
print(R.groupby(['regime']).size())
# base table: colour x green x exit
t=R.groupby(['col','green','exit']).apply(st).round(1)
print(t.to_string())
R.to_pickle('trades_c.pkl')
