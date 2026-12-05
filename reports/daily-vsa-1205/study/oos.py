import pandas as pd, numpy as np
S=pd.read_pickle('seq.pkl'); S['day']=S.date.dt.normalize()
S['ch']=pd.cut(S.ch30,[-1e9,-30,-10,10,30,1e9],labels=['≤−30','−30..−10','±10','10..30','>30']).astype(str)
cut=pd.Timestamp('2025-07-01')
EX=['E1','E2','E3','E4','E5','H14','H28','H56','H90']
res=[]
for keycols in (['s2'],['s3'],['s2','ch'],['s3','ch']):
  for vals,g in S.groupby(keycols):
    for e in EX:
      x=g[['day','r_'+e]].dropna(); x.columns=['day','r']
      x=x[x.groupby('day').r.transform('size')<3]
      a=x[x.day<cut].r; b=x[x.day>=cut].r
      if len(a)<25 or len(b)<25: continue
      tr=lambda r: r.sort_values().iloc[:-3].mean()
      res.append(dict(rule=' | '.join(map(str,vals if isinstance(vals,tuple) else (vals,))),e=e,na=len(a),ta=tr(a),wa=(a>0).mean()*100,nb=len(b),tb=tr(b),wb=(b>0).mean()*100,ab=b.mean()))
R=pd.DataFrame(res)
print('combos',len(R))
for th in (0,3,5,10):
    s=R[R.ta>th]; print(f'до 07.2025 trim>{th}%: {len(s)}; из них после тоже >0: {(s.tb>0).sum()} ({(s.tb>0).mean()*100:.0f}%); средний trim после {s.tb.mean():.1f}%')
print('всех комбинаций с trim>0 после 07.2025:',(R.tb>0).mean()*100)
pd.set_option('display.width',250)
print(R.sort_values('ta',ascending=False).head(25).round(1).to_string())
