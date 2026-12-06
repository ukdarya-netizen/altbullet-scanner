import pandas as pd, numpy as np, itertools
R=pd.read_pickle('R.pkl'); R['per']=np.where(R.date<pd.Timestamp('2026-10-01'),'a','b'); R['day']=R.date.dt.normalize()
R=R[~R.day.isin(pd.to_datetime(['2026-08-22','2026-10-15']))]
R['dep']=pd.cut(R.depth,[-1e9,-15,-8,-4,0],labels=['>15%','8–15%','4–8%','<4%']).astype(str)
R['bars']=pd.cut(R.bars_below,[-1,0,1,3,12],labels=['0','1','2–3','4–12']).astype(str)
R['c1']=R.col1_max.replace('', '—'); R['c4r']=R.col4_reclaim.where(R.col4_reclaim.isin(['W','M','O']),'тускл'); R['c4s']=R.col4_sweep.where(R.col4_sweep.isin(['W','M','O']),'тускл')
R['cnt']=np.where(R['count']>=2,'≥2 пивота','1 пивот'); R['rb']=pd.cut(R.reclaim_body,[-1e9,0,3,10,1e9],labels=['красн','0–3','3–10','>10']).astype(str)
feats=['typ','dep','bars','c1','c4r','c4s','cnt','rb']
res=[]
VALID={'e1':feats,'e4':feats,'e2':['cnt'],'e3':['cnt']}
for (en,sn,mg),g0 in R.groupby(['entry','stop','mg']):
  for k in (1,2,3):
    for combo in itertools.combinations(VALID[en],k):
      for vals,g in g0.groupby(list(combo)):
        a=g[g.per=='a'].pnl;b=g[g.per=='b'].pnl
        if len(a)<30 or len(b)<30: continue
        tr=lambda r:r.sort_values().iloc[:-3].mean()
        vals=vals if isinstance(vals,tuple) else (vals,)
        res.append(dict(entry=en,stop=sn,mg=mg[:7],rule=' & '.join(f'{c}={v}' for c,v in zip(combo,vals)),n_a=len(a),a=a.mean(),ta=tr(a),n_b=len(b),b=b.mean(),tb=tr(b)))
S=pd.DataFrame(res); S.to_pickle('scan2.pkl')
print('комбинаций',len(S),'плюс в обоих (без 3 лучших):',((S.ta>0)&(S.tb>0)).sum())
for th in (0,1,2):
    s=S[S.ta>th]; print(f'июл–сен >{th}%: {len(s)}; окт–дек тоже >0: {(s.tb>0).sum()} ({(s.tb>0).mean()*100:.0f}%)')
print('окт–дек >0 из всех:',round((S.tb>0).mean()*100,1))
pd.set_option('display.width',260); pd.set_option('display.max_colwidth',60)
print(S[(S.ta>0)&(S.tb>0)].sort_values('tb',ascending=False).head(40).round(2).to_string())
