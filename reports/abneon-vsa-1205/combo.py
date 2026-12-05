import pandas as pd, numpy as np, itertools
h=pd.read_pickle('hist2.pkl')
B=set('OMW')
c={}
for k in ['c1_test','c1_low','c1_entry','c1_prev','c4_touch','c4_buyer','c4_prev','cd_prev']:
    v=h[k].astype(str); dd=h[k+'_d'].astype(str) if k+'_d' in h else None
    c[k+'_bright']=v.isin(B); c[k+'_W']=v=='W'; c[k+'_grey']=v=='N'; c[k+'_notgrey']=v.isin(list('AYOMW'))
    if dd is not None:
        c[k+'_brightRed']=v.isin(B)&(dd=='-'); c[k+'_brightGreen']=v.isin(B)&(dd=='+')
        c[k+'_red']=dd=='-'; c[k+'_green']=dd=='+'
for k,ths in {'n1_bright24':[0,1,2,3],'n1_bright8':[0,1],'n1_bright_red_test':[0],'n1_bright_green_test':[0],'n4_bright6':[0,1],'n4_bright42':[1,3,5],'n1_grey24':[16,19]}.items():
    for t in ths: c[f'{k}>{t}']=h[k]>t; c[f'{k}<={t}']=h[k]<=t
for k,ths in {'zone_w':[3,4.5,6],'depth':[0,0.15,0.4,0.8,1],'entry_vs_top':[-1.5,0,1.5,3],'h_low_to_entry':[1,3],'h_test_to_entry':[4,8],'e_body':[0.5,1.5],'e_closepos':[0.5,0.7],'t4_lowwick':[0.2,0.4],'t4_closepos':[0.4,0.6],'drop7d':[-17,-12,-8,-5],'rise7d':[3,7,14],'ret24h':[-6,-3,0,3],'ma20d':[-12,-6,-2,3],'ma50d':[-20,-10,-3,7],'d_ret7':[-9,-5,-1,4],'breadth':[0.15,0.25,0.35],'med7':[-0.05,-0.02,0.01],'count':[2,3,5,9]}.items():
    for t in ths: c[f'{k}>{t}']=h[k]>t; c[f'{k}<={t}']=h[k]<=t
for k in ['sweep','flip','t4_red']: c[k]=h[k]==True; c['not_'+k]=h[k]==False
C=pd.DataFrame(c).fillna(False).astype(bool)
pnl=h.pnl.to_numpy(); A=(h.per=='JulSep').to_numpy(); mon=h.dt.dt.month.to_numpy()
names=list(C.columns); M=C.to_numpy()
def ev(mask):
    n=mask.sum()
    if n<80: return None
    a=mask&A; b=mask&~A
    if b.sum()<60 or a.sum()<40: return None
    ms=[pnl[mask&(mon==m)].sum() for m in (7,8,9,10,11,12)]
    return n,pnl[mask].sum(),pnl[mask].mean(),a.sum(),pnl[a].mean(),b.sum(),pnl[b].mean(),sum(x>0 for x in ms)
res=[]
for i in range(len(names)):
    r=ev(M[:,i]); 
    if r: res.append(((names[i],),)+r)
for i,j in itertools.combinations(range(len(names)),2):
    r=ev(M[:,i]&M[:,j])
    if r: res.append(((names[i],names[j]),)+r)
R=pd.DataFrame(res,columns=['cond','n','sum','avg','nA','avgA','nB','avgB','posMonths'])
R.to_pickle('combo2.pkl')
q=R[(R.avgA>0)&(R.avgB>0)].sort_values('avgB',ascending=False)
print(len(R),len(q)); print(q.head(40).to_string())
