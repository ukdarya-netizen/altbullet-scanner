import pandas as pd, numpy as np, pickle
H=3600_000
P1,P4,PD,V1,V4=pickle.load(open('data.pkl','rb'))
E=pd.read_pickle('ev.pkl')
MG={'Stealth (БУ+10, трейл +20/10, 4д)':dict(part=None,gap=10,days=4),'ABNeon (50% на +8, БУ+10, трейл +20/20, 4д)':dict(part=8,gap=20,days=4),'IB (БУ+10, трейл +20/20, 5д)':dict(part=None,gap=20,days=5)}
def sim(path,entry,sl,part,gap,days):
    peak=0;be=False;half=None;n=days*24
    for x in path[:n]:
        o,h,l,c=x[1:]
        if l<=sl:
            r=(min(sl,o)/entry-1)*100
            return (r if half is None else 0.5*half+0.5*r), ('стоп' if not be else ('трейлинг' if peak>=20 else 'БУ'))
        hp=(h/entry-1)*100; peak=max(peak,hp)
        if part and half is None and hp>=part: half=part
        if hp>=10 and not be: be=True; sl=max(sl,entry)
        if peak>=20: sl=max(sl,entry*(1+(peak-gap)/100))
    if len(path)<n: return None,None
    r=(path[n-1,4]/entry-1)*100
    return (r if half is None else 0.5*half+0.5*r),'время'
rows=[]
for e in E.itertuples():
    A=P1[e.symbol]
    for en in ('e1','e2','e3','e4'):
        price=getattr(e,en); tt=getattr(e,en+'_t')
        if price is None or not np.isfinite(price) or tt is None or not np.isfinite(tt): continue
        i=np.searchsorted(A[:,0],tt); path=A[i:]
        stops={'под минимум пролива':e.sweep_low*0.99,'−8%':price*0.92,'−12%':price*0.88,'под минимум, не дальше −15%':max(e.sweep_low*0.99,price*0.85)}
        for sn,sp in stops.items():
            if sp>=price: continue
            for mn,m in MG.items():
                pnl,how=sim(path,price,sp,m['part'],m['gap'],m['days'])
                if pnl is None: continue
                rows.append(dict(idx=e.Index,symbol=e.symbol,date=pd.to_datetime(tt,unit='ms'),entry=en,stop=sn,mg=mn,stoppct=(sp/price-1)*100,pnl=pnl,how=how))
R=pd.DataFrame(rows).merge(E,left_on='idx',right_index=True,suffixes=('','_e'))
R.to_pickle('R.pkl'); print(len(R))
