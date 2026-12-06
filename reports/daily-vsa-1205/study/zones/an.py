import pandas as pd, numpy as np
R=pd.read_pickle('R.pkl'); R['day']=R.date.dt.normalize()
R=R[R.groupby(['col','kind','green','stop','exit','day']).ret.transform('size')<3]  # без массовых дней
cut=pd.Timestamp('2025-07-01')
def st(g):
    a=g[g.date<cut].ret; b=g[g.date>=cut].ret
    tr=lambda r: r.sort_values().iloc[:-3].mean() if len(r)>5 else np.nan
    return pd.Series(dict(n=len(g),avg=g.ret.mean(),trim=tr(g.ret),win=(g.ret>0).mean()*100,stops=(g.how=='стоп').mean()*100,
      p10=g.ret.quantile(.1),mae10=g.mae.quantile(.1),n_до=len(a),до=a.mean(),n_после=len(b),после=b.mean()))
pd.set_option('display.width',260); pd.set_option('display.max_rows',500)
x=R[(R.col=='W')&R.green&R.single]
print('=== одиночная белая зелёная: тип × стоп × выход')
print(x.groupby(['kind','stop','exit']).apply(st).round(1).to_string())
