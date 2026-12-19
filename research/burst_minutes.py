#!/usr/bin/env python3
"""
Stealth research: per-minute aggregates of market orders (Binance USDT-M aggTrades + Bybit linear trades).
Reads only public archives (data.binance.vision, public.bybit.com). No DB, no secrets.
For every coin and UTC day writes minute rows; raw archives are deleted right after processing.

Order = all fills with the same timestamp (ms) and the same taker side.
"Big" buy threshold for day D = 99.5th percentile of that venue's buy orders >= $100 over days D-3..D-1 (exact, per venue).

Output (per coin):  OUT/minutes/<COIN>.csv.gz   columns:
  ts (UTC minute start, ms), px (last price: Binance if traded this minute else Bybit), hi, lo,
  bn_buy, bn_sell, bn_big, bn_big2, bn_mxb, by_buy, by_sell, by_big, by_big2, by_mxb
  (*_buy/_sell = taker buy/sell USD; *_big = count of buy orders >= threshold; *_big2 = >= 2x threshold; *_mxb = largest buy order USD)
Also OUT/thresholds.csv (coin, venue, date, thr_usd, n_orders_prev3d) and OUT/manifest.csv (coin, venue, date, url, status, rows).
"""
import argparse, csv, gzip, io, os, random, re, sys, time, zipfile, urllib.request, urllib.error, hashlib
from datetime import date, timedelta
import numpy as np, pandas as pd

BN_LIST = "https://s3-ap-northeast-1.amazonaws.com/data.binance.vision?delimiter=/&prefix=data/futures/um/daily/aggTrades/"
BN_URL  = "https://data.binance.vision/data/futures/um/daily/aggTrades/{s}/{s}-aggTrades-{d}.zip"
BY_LIST = "https://public.bybit.com/trading/"
BY_URL  = "https://public.bybit.com/trading/{s}/{s}{d}.csv.gz"
MAJORS = {"BTC","ETH","BNB","SOL","XRP","DOGE","ADA","TRX","TON","LTC","BCH","LINK","AVAX","DOT","XLM","SHIB","1000SHIB",
          "USDC","FDUSD","TUSD","USDP","DAI","BUSD","EUR","WBTC","BTCDOM","DEFI"}
UA = {"User-Agent": "Mozilla/5.0 research"}

def get(url, tries=4):
    for i in range(tries):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=180) as r:
                return 200, r.read()
        except urllib.error.HTTPError as e:
            if e.code == 404: return 404, None
            err = e.code
        except Exception as e:
            err = str(e)[:80]
        time.sleep(2 * (i + 1))
    return err, None

def list_binance():
    syms, marker = set(), ""
    while True:
        code, b = get(BN_LIST + (f"&marker={marker}" if marker else ""))
        if code != 200: raise SystemExit(f"binance listing failed: {code}")
        t = b.decode()
        found = re.findall(r"<Prefix>data/futures/um/daily/aggTrades/([A-Z0-9]+)/</Prefix>", t)
        syms.update(found)
        if "<IsTruncated>true</IsTruncated>" in t and found:
            marker = f"data/futures/um/daily/aggTrades/{found[-1]}/"
        else: break
    return syms

def list_bybit():
    code, b = get(BY_LIST)
    if code != 200: raise SystemExit(f"bybit listing failed: {code}")
    return set(re.findall(r'href="([A-Z0-9]+)/"', b.decode()))

def read_binance(raw):
    z = zipfile.ZipFile(io.BytesIO(raw)); f = z.open(z.namelist()[0])
    head = f.peek(64)[:64] if hasattr(f, "peek") else b""
    d = pd.read_csv(z.open(z.namelist()[0]), header=0 if b"agg_trade_id" in head or b"price" in head else None)
    if d.shape[1] >= 7 and "transact_time" not in d.columns:
        d = d.iloc[:, :7]; d.columns = ["agg_trade_id","price","quantity","first_trade_id","last_trade_id","transact_time","is_buyer_maker"]
    t = d.transact_time.astype("int64").values; t = np.where(t > 1e15, t // 1000, t)
    buy = ~d.is_buyer_maker.astype(str).str.lower().eq("true").values
    px = d.price.astype(float).values; usd = px * d.quantity.astype(float).values
    return t, buy, px, usd

def read_bybit(raw):
    d = pd.read_csv(io.BytesIO(gzip.decompress(raw)), usecols=["timestamp","side","price","foreignNotional"])
    t = (d.timestamp.astype(float) * 1000).round().astype("int64").values
    return t, d.side.eq("Buy").values, d.price.astype(float).values, d.foreignNotional.astype(float).values

def orders(t, buy, px, usd):
    o = pd.DataFrame({"t": t, "buy": buy, "px": px, "usd": usd})
    g = o.groupby(["t", "buy"], sort=True).agg(usd=("usd", "sum"), px=("px", "last")).reset_index()
    g["m"] = g.t // 60000 * 60000
    return g

def minute_frame(g, thr, pref):
    mm = g.groupby("m").agg(px=("px", "last"), hi=("px", "max"), lo=("px", "min"))
    b = g[g.buy]; s = g[~g.buy]
    mm[f"{pref}_buy"] = b.groupby("m").usd.sum(); mm[f"{pref}_sell"] = s.groupby("m").usd.sum()
    mm[f"{pref}_mxb"] = b.groupby("m").usd.max()
    if thr is not None and thr == thr:
        mm[f"{pref}_big"] = b[b.usd >= thr].groupby("m").size(); mm[f"{pref}_big2"] = b[b.usd >= 2 * thr].groupby("m").size()
    else:
        mm[f"{pref}_big"] = np.nan; mm[f"{pref}_big2"] = np.nan
    return mm.fillna({f"{pref}_buy": 0, f"{pref}_sell": 0, f"{pref}_mxb": 0, f"{pref}_big": 0, f"{pref}_big2": 0}) if thr == thr and thr is not None else mm.fillna({f"{pref}_buy": 0, f"{pref}_sell": 0, f"{pref}_mxb": 0})

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", required=True)
    ap.add_argument("--start", default="2026-09-18"); ap.add_argument("--end", default="2026-12-17")
    ap.add_argument("--must", default="")          # comma-separated coins always included
    ap.add_argument("--random", type=int, default=100); ap.add_argument("--seed", type=int, default=1219)
    ap.add_argument("--coins", default="")         # explicit list (overrides universe)
    ap.add_argument("--local", default="")         # test mode: dir with already downloaded archives
    a = ap.parse_args()
    os.makedirs(os.path.join(a.out, "minutes"), exist_ok=True)
    days = []; d = date.fromisoformat(a.start)
    while d <= date.fromisoformat(a.end): days.append(d.isoformat()); d += timedelta(days=1)

    if a.coins:
        coins = [c.strip().upper() for c in a.coins.split(",") if c.strip()]
    else:
        bn = {s[:-4] for s in list_binance() if s.endswith("USDT")}
        by = {s[:-4] for s in list_bybit() if s.endswith("USDT")}
        both = sorted(c for c in bn & by if c not in MAJORS and not c.endswith("UP") and not c.endswith("DOWN"))
        must = [c.strip().upper() for c in a.must.split(",") if c.strip()]
        rnd = random.Random(a.seed); pool = [c for c in both if c not in must]
        coins = must + rnd.sample(pool, min(a.random, len(pool)))
        with open(os.path.join(a.out, "universe.csv"), "w") as f:
            f.write("coin,in_binance,in_bybit,selected,reason\n")
            for c in sorted(bn | by):
                f.write(f"{c},{int(c in bn)},{int(c in by)},{int(c in coins)},{'must' if c in must else ('random' if c in coins else '')}\n")
    man_p = os.path.join(a.out, "manifest.csv"); thr_p = os.path.join(a.out, "thresholds.csv")
    done = set()
    if os.path.exists(man_p):
        for r in csv.DictReader(open(man_p)): done.add((r["coin"], r["venue"], r["date"]))
    else:
        open(man_p, "w").write("coin,venue,date,url,status,rows,sha256_12\n")
    if not os.path.exists(thr_p): open(thr_p, "w").write("coin,venue,date,thr_usd,n_orders_prev3d\n")
    print(f"coins={len(coins)} days={len(days)}", flush=True)

    for ci, coin in enumerate(coins):
        outf = os.path.join(a.out, "minutes", f"{coin}.csv.gz")
        if all((coin, v, dd) in done for v in ("bn", "by") for dd in days) and os.path.exists(outf):
            continue
        sym = coin + "USDT"; hist = {"bn": [], "by": []}; frames = []
        for dd in days:
            per = []
            for v in ("bn", "by"):
                url = (BN_URL if v == "bn" else BY_URL).format(s=sym, d=dd)
                if a.local:
                    p = os.path.join(a.local, v, sym, os.path.basename(url))
                    code, raw = (200, open(p, "rb").read()) if os.path.exists(p) else (404, None)
                else:
                    code, raw = get(url)
                rows = 0; sh = ""
                if code == 200 and raw:
                    sh = hashlib.sha256(raw).hexdigest()[:12]
                    try:
                        t, buy, px, usd = (read_binance if v == "bn" else read_bybit)(raw)
                        g = orders(t, buy, px, usd); rows = len(t)
                        prev = hist[v][-3:]
                        if prev:
                            allp = np.concatenate(prev); thr = float(np.quantile(allp, 0.995)) if len(allp) >= 200 else float("nan"); nprev = len(allp)
                        else:
                            thr = float("nan"); nprev = 0
                        open(thr_p, "a").write(f"{coin},{v},{dd},{thr},{nprev}\n")
                        bu = g.loc[g.buy & (g.usd >= 100), "usd"].values.astype(np.float32); hist[v].append(bu); hist[v] = hist[v][-3:]
                        per.append(minute_frame(g, thr, v))
                    except Exception as e:
                        code = f"parse_error:{str(e)[:60]}"
                    del raw
                else:
                    hist[v].append(np.array([], dtype=np.float32)); hist[v] = hist[v][-3:]
                open(man_p, "a").write(f"{coin},{v},{dd},{url},{code},{rows},{sh}\n")
            if per:
                m = per[0] if len(per) == 1 else None
                if len(per) == 2:
                    bnf, byf = per
                    m = bnf.drop(columns=["px","hi","lo"]).join(byf.drop(columns=["px","hi","lo"]), how="outer")
                    m["px"] = bnf.px.reindex(m.index).fillna(byf.px.reindex(m.index))
                    m["hi"] = pd.concat([bnf.hi, byf.hi], axis=1).max(axis=1).reindex(m.index)
                    m["lo"] = pd.concat([bnf.lo, byf.lo], axis=1).min(axis=1).reindex(m.index)
                frames.append(m)
        cols = ["px","hi","lo","bn_buy","bn_sell","bn_big","bn_big2","bn_mxb","by_buy","by_sell","by_big","by_big2","by_mxb"]
        if frames:
            M = pd.concat(frames).sort_index()
            for c in cols:
                if c not in M: M[c] = np.nan
            M = M[cols]; M.index.name = "ts"
            M.to_csv(outf, compression="gzip", float_format="%.8g")
        print(f"[{ci+1}/{len(coins)}] {coin} minutes={len(frames) and len(M)}", flush=True)

if __name__ == "__main__":
    main()
