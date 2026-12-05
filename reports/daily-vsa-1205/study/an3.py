import pandas as pd, numpy as np
R=pd.read_pickle('trades_c.pkl')
pd.set_option('display.width',250); pd.set_option('display.max_rows',800)
def st(g): 
    r=g.ret
    return pd.Series(dict(n=len(g),avg=r.mean(),avg_bez_top5=r.sort_values().iloc[:-5].mean() if len(r)>5 else np.nan,win=(r>0).mean()*100,
      p10=r.quantile(.1),p25=r.quantile(.25),p75=r.quantile(.75),p90=r.quantile(.9),mae=g.mae.mean(),mae10=g.mae.quantile(.1),days=g.days.mean()))
x=R[(R.col=='W')&(~R.green)&(R.single)]
print('red single W by body & exit')
x['b2']=pd.cut(x.body,[-1,2,3,5,7,10,15,1e9])
print(x.groupby(['exit','b2']).apply(st).round(1).to_string())
y=x[(x.body>3)&(x.body<=10)]
print(y.groupby(['exit','yr']).apply(st)[['n','avg','win']].round(1).unstack().to_string())
print(y.groupby(['exit','regime']).apply(st)[['n','avg','win']].round(1).unstack().to_string())
