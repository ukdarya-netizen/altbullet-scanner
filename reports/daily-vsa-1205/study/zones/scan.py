import pandas as pd, numpy as np, itertools
R=pd.read_pickle('R.pkl'); R['day']=R.date.dt.normalize()
R['dir']=np.where(R.green,'зел','крас')
R['base']=pd.cut(R.rng60,[-1,30,60,100,1e9],labels=['база≤30%','30–60','60–100','>100']).astype(str)
R['ch']=pd.cut(R.ch30,[-1e9,-30,-10,10,30,1e9],labels=['≤−30','−30..−10','±10','10..30','>30']).astype(str)
R['bb']=pd.cut(R.body,[-1,3,10,1e9],labels=['≤3','3–10','>10']).astype(str)
cut=pd.Timestamp('2025-07-01')
feats=['dir','single','base','ch','bb']
res=[]
for (col,kind),g0 in R.groupby(['col','kind']):
  for k in range(0,3):
    for combo in itertools.combinations(feats,k):
      for (sn,xn),g1 in g0.groupby(['stop','exit']):
        groups=[((),g1)] if not combo else g1.groupby(list(combo))
        for vals,g in groups:
          g=g[g.groupby('day').ret.transform('size')<3]
          a=g[g.date<cut].ret; b=g[g.date>=cut].ret
          if len(a)<25 or len(b)<25: continue
          tr=lambda r: r.sort_values().iloc[:-3].mean()
          vals=vals if isinstance(vals,tuple) else (vals,)
          res.append(dict(col=col,kind=kind,rule=' & '.join(f'{c}={v}' for c,v in zip(combo,vals)),stop=sn,exit=xn,na=len(a),ta=tr(a),nb=len(b),tb=tr(b),avg_b=b.mean(),win_b=(b>0).mean()*100))
S=pd.DataFrame(res); S.to_pickle('scan.pkl')
print('комбинаций',len(S))
for th in (0,3,5):
    s=S[S.ta>th]; print(f'до 07.2025 trim>{th}%: {len(s)}; после тоже >0: {(s.tb>0).sum()} ({(s.tb>0).mean()*100:.0f}%), средний после {s.tb.mean():.1f}')
print('после 07.2025 >0 среди всех:', round((S.tb>0).mean()*100,1))
pd.set_option('display.width',260)
print(S[(S.ta>0)&(S.tb>0)].sort_values('tb',ascending=False).head(25).round(1).to_string())
