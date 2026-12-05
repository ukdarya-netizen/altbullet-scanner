import pandas as pd, numpy as np
from feat import PD,P4,H,H4,D
def classify(s,top,bottom,t_test,t_entry_close):
    ad=PD.get(s); a4=P4.get(s)
    if ad is None or a4 is None or not top==top: return None,None
    k=np.searchsorted(ad[:,0],(t_test//D)*D)-1   # last day closed before the test day
    if k<0: return None,None
    pdc=ad[k,4]
    if top<pdc: return 'A: зона была поддержкой',pdc
    # resistance per rule; look for a recent 4h close under the bottom and how fast price came back
    j=np.searchsorted(a4[:,0],t_entry_close-H4,side='right')  # 4h bars closed by entry
    closes=a4[:j]
    below=np.where(closes[:,4]<bottom)[0]
    if len(below)==0: return 'B2: зона была сопротивлением, без закрытия под зоной',pdc
    lb=below[-1]
    # start of the below-run
    st=lb
    while st-1>=0 and closes[st-1,4]<bottom: st-=1
    run=lb-st+1
    back=j-1-lb  # bars since last close under
    if run<=3 and back<=6: return 'B1: ложный пробой вниз и возврат (≤3 свечей 4ч под зоной)',pdc
    return 'B2: зона была сопротивлением, долго под зоной',pdc
h=pd.read_pickle('hist2.pkl')
res=[classify(r.symbol,r.top,r.bottom,int(r.testTime),int(r.entryTime)+H) for r in h.itertuples()]
h['grp']=[x[0] for x in res]
def S(x): return pd.Series({'n':len(x),'ср':x.pnl.mean(),'сумма':x.pnl.sum(),'пик≥10%':(x.peak>=10).mean()*100,'пик≥20%':(x.peak>=20).mean()*100,'стоп/отм%':x.how.isin(['stop','cancel']).mean()*100})
print('ПРОГОН (текущие правила кроме «зона была поддержкой», 15.07–04.12)')
print(h.groupby(['grp','per']).apply(S).round(2).to_string())
h.to_pickle('hist_fbd.pkl')
# live
s=pd.read_pickle('all2.pkl')
s['tms']=s['ms']
res=[]
for r in s.itertuples():
    try:
        tt=int(float(r.top)); 
    except: pass
    res.append(classify(r.symbol,float(r.top) if r.top else np.nan,float(r.bottom) if r.bottom else np.nan,int(r.ms),((int(r.ms)//H)+1)*H)[0])
s['grp']=res
print('\nЖИВЫЕ 469 (итог пересчитан по свечам одинаково)')
print(s.groupby(['grp','per']).apply(S).round(2).to_string())
x=s[s.grp.astype(str).str.startswith('B1')].sort_values('dt')
print(x[['symbol','dt','pnl','peak','how']].round(1).to_string(index=False))
