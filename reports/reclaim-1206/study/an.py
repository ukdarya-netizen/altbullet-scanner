import pandas as pd, numpy as np
R=pd.read_pickle('R.pkl'); R['per']=np.where(R.date<pd.Timestamp('2026-10-01'),'июл–сен','окт–дек')
R['day']=R.date.dt.normalize()
cnt=R[(R.stop=='−8%')&(R.mg.str.startswith('Stealth'))&(R.entry=='e1')].groupby('day').size(); busy=cnt[cnt>cnt.mean()+3*cnt.std()].index; print('массовых дней',len(busy),list(busy.strftime('%m-%d')))
R=R[~R.day.isin(busy)]
EN={'e1':'закрытие 4ч возврата','e2':'первое закрытие 1ч над низом зоны','e3':'первая яркая зелёная 1ч над низом','e4':'первая яркая зелёная 4ч над низом'}
def st(g):
    a=g[g.per=='июл–сен'].pnl;b=g[g.per=='окт–дек'].pnl
    return pd.Series(dict(n1=len(a),jul_sep=a.mean(),n2=len(b),oct_dec=b.mean(),stop=(g.how=='стоп').mean()*100,good=((g.how=='трейлинг')|((g.how=='время')&(g.pnl>=10))).mean()*100,stopavg=g.stoppct.mean()))
pd.set_option('display.width',250); pd.set_option('display.max_rows',300)
x=R[R.stop.isin(['под минимум пролива','−8%','под минимум, не дальше −15%'])]
t=x.groupby(['entry','stop','mg']).apply(st).round(2); t.index=t.index.set_levels([t.index.levels[0].map(EN),t.index.levels[1],t.index.levels[2]]); print(t.to_string())
