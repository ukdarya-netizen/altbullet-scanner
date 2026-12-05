import pandas as pd, numpy as np, itertools
R=pd.read_pickle('trades_c.pkl')
R['day']=R.date.dt.normalize()
R['pc']=np.where(R.prev.isin(['W','M','O']),R.prev,'тускл')
R['dir']=np.where(R.green,'зел','крас'); R['pdir']=np.where(R.prevgreen,'зел','крас')
feats={'col':['W','M','O'],'dir':['зел','крас'],'bb':['тело≤3','3–10','>10'],'single':[True,False],'ch':['≤−30','−30..−10','±10','10..30','>30'],'pc':['W','M','O','тускл']}
R['ch']=pd.cut(R.ch30,[-1e9,-30,-10,10,30,1e9],labels=feats['ch']).astype(str)
R['bb']=R.bb.astype(str)
res=[]
keys=list(feats)
for k in range(2,5):
  for combo in itertools.combinations(keys,k):
    if 'col' not in combo: continue
    for ex,g0 in R.groupby('exit'):
      for vals,g in g0.groupby(list(combo)):
        if len(g)<40: continue
        cnt=g.groupby('day').ret.transform('size'); g2=g[cnt<3]
        if len(g2)<30: continue
        a=g2.ret.mean(); 
        by=g2.groupby('regime').ret.agg(['size','mean'])
        if len(by)<2 or by['size'].min()<10: continue
        yrs=g2.groupby('yr').ret.agg(['size','mean']); yrs=yrs[yrs['size']>=8]
        res.append(dict(exit=ex,rule=' & '.join(f'{c}={v}' for c,v in zip(combo,vals if isinstance(vals,tuple) else (vals,))),
          n=len(g2),avg=a,trim=g2.ret.sort_values().iloc[:-3].mean(),win=(g2.ret>0).mean()*100,
          fall=by.loc['падение','mean'] if 'падение' in by.index else np.nan,rise=by.loc['рост','mean'] if 'рост' in by.index else np.nan,
          yrs_pos=f"{(yrs['mean']>0).sum()}/{len(yrs)}",mae=g2.mae.mean()))
S=pd.DataFrame(res)
S['robust']=(S.fall>0)&(S.rise>0)&(S.trim>0)
pd.set_option('display.width',250);pd.set_option('display.max_colwidth',70)
print(len(S), S.robust.sum())
print(S[S.robust].sort_values('trim',ascending=False).head(40).round(1).to_string())
S.to_pickle('scan.pkl')
