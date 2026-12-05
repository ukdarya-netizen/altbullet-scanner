import pandas as pd, numpy as np, pickle
d=pickle.load(open('daily.pkl','rb'))
CAP=180
EX={'E1':lambda c,g:(c=='W')&~g,'E2':lambda c,g:np.isin(c,['W','M'])&~g,'E3':lambda c,g:np.isin(c,['W','M','O'])&~g,
    'E4':lambda c,g:(c=='W'),'E5':lambda c,g:np.isin(c,['W','M','O'])}
HOLD={'H14':14,'H28':28,'H56':56,'H90':90}
def nxt(mask):
    n=len(mask); out=np.full(n,-1); last=-1
    for k in range(n-1,-1,-1):
        out[k]=last
        if mask[k]: last=k
    return out
recs=[]
for s,df in d.items():
    o=df.open.to_numpy();cl=df.close.to_numpy();lo=df.low.to_numpy();c=df.col.to_numpy().astype(str);n=len(df)
    if n<60: continue
    g=cl>=o; cls=np.where(np.isin(c,['W','M','O']),c,'d'); tok=np.char.add(cls.astype(str),np.where(g,'+','-'))
    bright=np.isin(c,['W','M','O'])
    t=pd.to_datetime(df.index,unit='ms')
    ch30=np.full(n,np.nan); ch30[30:]=(cl[30:]/cl[:-30]-1)*100
    nx={k:nxt(f(c,g)) for k,f in EX.items()}
    cummin=None
    for i in range(32,n-1):
        if not bright[i-2:i+1].any(): continue
        s2=tok[i-1]+' '+tok[i]; s3=tok[i-2]+' '+s2
        rr={}
        for k in EX:
            j=nx[k][i]
            if j==-1 or j-i>CAP:
                if i+CAP>n-1: rr[k]=(np.nan,np.nan); continue
                j=i+CAP
            rr[k]=((cl[j]/cl[i]-1)*100, (lo[i+1:j+1].min()/cl[i]-1)*100)
        for k,H in HOLD.items():
            if i+H>n-1: rr[k]=(np.nan,np.nan); continue
            j=i+H; rr[k]=((cl[j]/cl[i]-1)*100,(lo[i+1:j+1].min()/cl[i]-1)*100)
        base=dict(sym=s,date=t[i],s2=s2,s3=s3,ch30=ch30[i])
        for k,(r,m) in rr.items(): base['r_'+k]=r; base['m_'+k]=m
        recs.append(base)
S=pd.DataFrame(recs); S.to_pickle('seq.pkl'); print(len(S))
