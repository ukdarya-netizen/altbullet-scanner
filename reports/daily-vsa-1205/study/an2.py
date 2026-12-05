import pandas as pd, numpy as np, pickle
R=pd.read_pickle('trades_c.pkl')
d=pickle.load(open('daily.pkl','rb'))
# baseline: every day, hold H
B=[]
for s,df in d.items():
    cl=df.close.to_numpy();n=len(cl);t=pd.to_datetime(df.index,unit='ms')
    for H in(14,28,56):
        if n>H+20: B.append(pd.DataFrame({'H':H,'ret':(cl[H:]/cl[:-H]-1)*100,'yr':t[:-H].year}))
B=pd.concat(B); print('BASELINE any day'); print(B.groupby(['H']).ret.agg(['size','mean',lambda x:(x>0).mean()*100]).round(1))
print(B.groupby(['H','yr']).ret.mean().unstack().round(1))
pd.set_option('display.width',250); pd.set_option('display.max_rows',800)
R['ch']=pd.cut(R.ch30,[-1e9,-30,-10,10,30,1e9],labels=['≤−30','−30..−10','±10','10..30','>30'])
def st(g): return pd.Series(dict(n=len(g),avg=g.ret.mean(),win=(g.ret>0).mean()*100,mae=g.mae.mean()))
for ex in ['E3 красная бел/фиол/оранж','E4 любая белая','H28 28 дней','H56 56 дней']:
    x=R[(R.exit==ex)&(R.col=='W')]
    print('\n==',ex,'белая')
    print(x.groupby(['green','single','bb']).apply(st).round(1).to_string())
    print(x.groupby(['green','ch']).apply(st).round(1).to_string())
    print(x.groupby(['green','regime']).apply(st).round(1).to_string())
