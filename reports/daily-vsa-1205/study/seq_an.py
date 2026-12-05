import pandas as pd, numpy as np
S=pd.read_pickle('seq.pkl'); S['day']=S.date.dt.normalize(); S['yr']=S.date.dt.year
reg=pd.read_pickle('trades_c.pkl')[['date','mkt']].drop_duplicates('date').set_index('date').mkt
S['regime']=np.where(S.date.map(reg)>0,'рост','падение')
S['ch']=pd.cut(S.ch30,[-1e9,-30,-10,10,30,1e9],labels=['≤−30','−30..−10','±10','10..30','>30']).astype(str)
EXN={'E1':'кр.белая','E2':'кр.бел/фиол','E3':'кр.бел/фиол/ор','E4':'любая белая','E5':'любая яркая','H14':'14д','H28':'28д','H56':'56д','H90':'90д'}
res=[]
for keycols in (['s2'],['s3'],['s2','ch'],['s3','ch']):
  for vals,g in S.groupby(keycols):
    if len(g)<40: continue
    for e in EXN:
      x=g[['day','yr','regime','r_'+e,'m_'+e]].dropna(); x.columns=['day','yr','regime','r','m']
      x=x[x.groupby('day').r.transform('size')<3]
      if len(x)<30: continue
      by=x.groupby('regime').r.agg(['size','mean'])
      yrs=x.groupby('yr').r.agg(['size','mean']); yrs=yrs[yrs['size']>=8]
      res.append(dict(rule=' | '.join(map(str,vals if isinstance(vals,tuple) else (vals,))),exit=EXN[e],n=len(x),avg=x.r.mean(),
        trim=x.r.sort_values().iloc[:-3].mean(),win=(x.r>0).mean()*100,p10=x.r.quantile(.1),p25=x.r.quantile(.25),p75=x.r.quantile(.75),
        fall=by['mean'].get('падение',np.nan),nf=by['size'].get('падение',0),rise=by['mean'].get('рост',np.nan),nr=by['size'].get('рост',0),
        yrs=f"{(yrs['mean']>0).sum()}/{len(yrs)}",ypos=(yrs['mean']>0).mean() if len(yrs) else 0,mae=x.m.mean(),mae10=x.m.quantile(.1)))
R=pd.DataFrame(res)
R['robust']=(R.fall>0)&(R.rise>0)&(R.trim>0)&(R.nf>=10)&(R.nr>=10)&(R.ypos>=0.75)
print('combos tested',len(R),'robust',R.robust.sum(), 'positive avg',(R.avg>0).sum())
pd.set_option('display.width',260)
print(R[R.robust].sort_values('trim',ascending=False).head(40).round(1).to_string())
R.to_pickle('seq_res.pkl')
