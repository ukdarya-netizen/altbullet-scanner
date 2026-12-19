#!/usr/bin/env python3
"""
Stealth research, part 2: per-minute order-book aggregates (Binance USDT-M bookDepth) and 5-minute
futures metrics (Binance USDT-M metrics: open interest etc.). Public archives only, no DB, no secrets.
Coins = names of *.csv.gz files in --coins-from (the minutes/ folder of burst-minutes-1219).
Raw archives are deleted right after processing.

OUT/book/<COIN>.csv.gz     ts (UTC minute start, ms), b02,a02,b1,a1,b2,a2,b5,a5  (cumulative notional USD within ±0.2/1/2/5% of price; last snapshot in the minute)
OUT/metrics/<COIN>.csv.gz  ts (ms), oi_contracts, oi_usd, toptrader_ls_count, toptrader_ls_sum, ls_count, taker_ls_vol  (as published)
OUT/manifest_book.csv      coin, kind, date, url, status, rows, sha256_12
"""
import argparse, csv, io, os, glob, time, zipfile, hashlib, urllib.request, urllib.error
from datetime import date, timedelta
import pandas as pd
BD="https://data.binance.vision/data/futures/um/daily/bookDepth/{s}/{s}-bookDepth-{d}.zip"
MT="https://data.binance.vision/data/futures/um/daily/metrics/{s}/{s}-metrics-{d}.zip"
UA={"User-Agent":"Mozilla/5.0 research"}
def get(url,tries=4):
    err=None
    for i in range(tries):
        try:
            with urllib.request.urlopen(urllib.request.Request(url,headers=UA),timeout=180) as r: return 200,r.read()
        except urllib.error.HTTPError as e:
            if e.code==404: return 404,None
            err=e.code
        except Exception as e: err=str(e)[:80]
        time.sleep(2*(i+1))
    return err,None
def read_zip(raw):
    z=zipfile.ZipFile(io.BytesIO(raw)); return pd.read_csv(z.open(z.namelist()[0]))
def book(raw):
    d=read_zip(raw); d['ts']=pd.to_datetime(d['timestamp'])
    p=d.pivot_table(index='ts',columns='percentage',values='notional',aggfunc='last')
    o=pd.DataFrame(index=p.index)
    for k,c in [('b02',-0.2),('a02',0.2),('b1',-1.0),('a1',1.0),('b2',-2.0),('a2',2.0),('b5',-5.0),('a5',5.0)]:
        o[k]=p[c] if c in p.columns else float('nan')
    o.index=o.index.floor('1min'); o=o[~o.index.duplicated(keep='last')]
    o.index=((o.index-pd.Timestamp(0))//pd.Timedelta('1ms')).astype('int64'); return o
def metrics(raw):
    d=read_zip(raw); t=pd.to_datetime(d['create_time'])
    o=pd.DataFrame({'oi_contracts':d.get('sum_open_interest'),'oi_usd':d.get('sum_open_interest_value'),
        'toptrader_ls_count':d.get('count_toptrader_long_short_ratio'),'toptrader_ls_sum':d.get('sum_toptrader_long_short_ratio'),
        'ls_count':d.get('count_long_short_ratio'),'taker_ls_vol':d.get('sum_taker_long_short_vol_ratio')})
    o.index=((t-pd.Timestamp(0))//pd.Timedelta('1ms')).astype('int64').values; return o
def main():
    ap=argparse.ArgumentParser(); ap.add_argument('--out',required=True); ap.add_argument('--coins-from',required=True)
    ap.add_argument('--start',default='2026-09-18'); ap.add_argument('--end',default='2026-12-17'); ap.add_argument('--local',default='')
    a=ap.parse_args()
    coins=sorted(os.path.basename(f).replace('.csv.gz','') for f in glob.glob(os.path.join(a.coins_from,'*.csv.gz')))
    for sub in ('book','metrics'): os.makedirs(os.path.join(a.out,sub),exist_ok=True)
    days=[]; d=date.fromisoformat(a.start)
    while d<=date.fromisoformat(a.end): days.append(d.isoformat()); d+=timedelta(days=1)
    man=os.path.join(a.out,'manifest_book.csv'); done=set()
    if os.path.exists(man):
        for r in csv.DictReader(open(man)): done.add((r['coin'],r['kind'],r['date']))
    else: open(man,'w').write('coin,kind,date,url,status,rows,sha256_12\n')
    print(f'coins={len(coins)} days={len(days)}',flush=True)
    for ci,c in enumerate(coins):
        s=c+'USDT'
        for kind,url_t,fn in (('book',BD,book),('metrics',MT,metrics)):
            outf=os.path.join(a.out,kind,f'{c}.csv.gz')
            if all((c,kind,dd) in done for dd in days) and os.path.exists(outf): continue
            parts=[]
            for dd in days:
                url=url_t.format(s=s,d=dd)
                if a.local:
                    p=os.path.join(a.local,kind,s,os.path.basename(url)); code,raw=(200,open(p,'rb').read()) if os.path.exists(p) else (404,None)
                else: code,raw=get(url)
                rows=0; sh=''
                if code==200 and raw:
                    sh=hashlib.sha256(raw).hexdigest()[:12]
                    try: o=fn(raw); parts.append(o); rows=len(o)
                    except Exception as e: code=f'parse_error:{str(e)[:60]}'
                open(man,'a').write(f'{c},{kind},{dd},{url},{code},{rows},{sh}\n')
            if parts:
                M=pd.concat(parts); M=M[~M.index.duplicated(keep='last')].sort_index(); M.index.name='ts'
                M.to_csv(outf,compression='gzip',float_format='%.8g')
        print(f'[{ci+1}/{len(coins)}] {c}',flush=True)
if __name__=='__main__': main()
