#!/usr/bin/env python3
"""
WS benchmark for the Stealth live monitor (hybrid architecture decision).

Records public WebSocket market data for ~10 BingX coins on every reachable
exchange (Binance, Bybit, OKX, Bitget, Gate, MEXC), spot and futures SEPARATELY,
for N minutes, and measures data volume per stream category:

  trades     raw trades (aggressor side inside)
  bbo        best bid/ask stream
  depth_top  limited-depth book (15-50 levels, snapshots or snapshot+delta)
  depth_raw  all incremental L2 updates (deepest public feed)
  meta       tickers / OI / funding / liquidations
  control    pongs, acks

For each category: messages, raw bytes, gzip bytes, zstd bytes (if available).
Derived layers are built on top of raw data and their size measured too:
  bbo_1s.csv.gz, bands_10s.csv.gz (depth in USD within +-0.1/0.5/1/2/5% of mid),
  minute_features.csv.gz (spot/futures separate: n trades, buy/sell USD, max trade),
  oi_1m.csv.gz (Binance futures OI via REST).
Also: network bytes/s (avg, peak 10s), CPU %, RSS, event-loop lag, reconnects,
parse errors, exchange reachability probes (incl. BingX, KuCoin).

Nothing is written to any database. No API keys are used.

Usage:
  pip install websockets zstandard
  python3 research/ws_benchmark.py --minutes 60 --out out/ws_benchmark
  (optional) --coins SOL,DOGE,...   override automatic coin choice
"""
import argparse, asyncio, base64, csv, gzip, io, json, os, resource, sys, time, traceback, urllib.request
from collections import defaultdict

try:
    import websockets
except ImportError:
    print("missing module: pip install websockets"); sys.exit(2)
try:
    import zstandard as zstd
except ImportError:
    zstd = None

CATS = ["trades", "bbo", "depth_top", "depth_raw", "meta", "control", "other"]
BANDS = [0.1, 0.5, 1.0, 2.0, 5.0]
UA = {"User-Agent": "Mozilla/5.0 ws-benchmark"}

# ---------------------------------------------------------------- REST helpers
def http_get(url, timeout=20):
    try:
        req = urllib.request.Request(url, headers=UA)
        with urllib.request.urlopen(req, timeout=timeout) as r:
            body = r.read()
            return r.status, json.loads(body), None
    except urllib.error.HTTPError as e:
        try:
            body = e.read()[:300].decode("utf-8", "replace")
        except Exception:
            body = ""
        return e.code, None, body
    except Exception as e:
        return 0, None, repr(e)[:300]

PROBES = {
    "binance_spot": "https://api.binance.com/api/v3/ping",
    "binance_fut": "https://fapi.binance.com/fapi/v1/ping",
    "bybit": "https://api.bybit.com/v5/market/time",
    "okx": "https://www.okx.com/api/v5/public/time",
    "bitget": "https://api.bitget.com/api/v2/public/time",
    "gate": "https://api.gateio.ws/api/v4/spot/time",
    "mexc_spot": "https://api.mexc.com/api/v3/ping",
    "mexc_fut": "https://contract.mexc.com/api/v1/contract/ping",
    "kucoin": "https://api.kucoin.com/api/v1/timestamp",
    "bingx": "https://open-api.bingx.com/openApi/swap/v2/server/time",
}

# --------------------------------------------------------- instrument lists
# each returns {"fut": {base: (sym, mult)}, "spot": {base: sym}}
def inst_binance():
    out = {"fut": {}, "spot": {}}
    s, j, _ = http_get("https://fapi.binance.com/fapi/v1/exchangeInfo")
    if j:
        for x in j.get("symbols", []):
            if x.get("contractType") == "PERPETUAL" and x.get("quoteAsset") == "USDT" and x.get("status") == "TRADING":
                out["fut"][x["baseAsset"]] = (x["symbol"], 1.0)
    s, j, _ = http_get("https://api.binance.com/api/v3/exchangeInfo?permissions=SPOT")
    if j:
        for x in j.get("symbols", []):
            if x.get("quoteAsset") == "USDT" and x.get("status") == "TRADING":
                out["spot"][x["baseAsset"]] = x["symbol"]
    return out

def inst_bybit():
    out = {"fut": {}, "spot": {}}
    s, j, _ = http_get("https://api.bybit.com/v5/market/instruments-info?category=linear&limit=1000")
    if j:
        for x in (j.get("result") or {}).get("list", []):
            if x.get("quoteCoin") == "USDT" and x.get("status") == "Trading" and x.get("contractType") == "LinearPerpetual":
                out["fut"][x["baseCoin"]] = (x["symbol"], 1.0)
    s, j, _ = http_get("https://api.bybit.com/v5/market/instruments-info?category=spot&limit=1000")
    if j:
        for x in (j.get("result") or {}).get("list", []):
            if x.get("quoteCoin") == "USDT" and x.get("status") == "Trading":
                out["spot"][x["baseCoin"]] = x["symbol"]
    return out

def inst_okx():
    out = {"fut": {}, "spot": {}}
    s, j, _ = http_get("https://www.okx.com/api/v5/public/instruments?instType=SWAP")
    if j:
        for x in j.get("data", []):
            if x.get("settleCcy") == "USDT" and x.get("state") == "live":
                base = x.get("ctValCcy") or x["instId"].split("-")[0]
                out["fut"][base] = (x["instId"], float(x.get("ctVal") or 1))
    s, j, _ = http_get("https://www.okx.com/api/v5/public/instruments?instType=SPOT")
    if j:
        for x in j.get("data", []):
            if x.get("quoteCcy") == "USDT" and x.get("state") == "live":
                out["spot"][x["baseCcy"]] = x["instId"]
    return out

def inst_bitget():
    out = {"fut": {}, "spot": {}}
    s, j, _ = http_get("https://api.bitget.com/api/v2/mix/market/contracts?productType=USDT-FUTURES")
    if j:
        for x in j.get("data") or []:
            if x.get("quoteCoin") == "USDT" and x.get("symbolStatus", "normal") == "normal":
                out["fut"][x["baseCoin"]] = (x["symbol"], 1.0)
    s, j, _ = http_get("https://api.bitget.com/api/v2/spot/public/symbols")
    if j:
        for x in j.get("data") or []:
            if x.get("quoteCoin") == "USDT" and x.get("status", "online") == "online":
                out["spot"][x["baseCoin"]] = x["symbol"]
    return out

def inst_gate():
    out = {"fut": {}, "spot": {}}
    s, j, _ = http_get("https://api.gateio.ws/api/v4/futures/usdt/contracts")
    if isinstance(j, list):
        for x in j:
            if not x.get("in_delisting"):
                base = x["name"].rsplit("_", 1)[0]
                out["fut"][base] = (x["name"], float(x.get("quanto_multiplier") or 1))
    s, j, _ = http_get("https://api.gateio.ws/api/v4/spot/currency_pairs")
    if isinstance(j, list):
        for x in j:
            if x.get("quote") == "USDT" and x.get("trade_status") == "tradable":
                out["spot"][x["base"]] = x["id"]
    return out

def inst_mexc():
    out = {"fut": {}, "spot": {}}
    s, j, _ = http_get("https://contract.mexc.com/api/v1/contract/detail")
    if j:
        data = j.get("data") or []
        if isinstance(data, dict):
            data = [data]
        for x in data:
            if x.get("quoteCoin") == "USDT" and x.get("state", 0) == 0 and x.get("settleCoin", "USDT") == "USDT":
                out["fut"][x["baseCoin"]] = (x["symbol"], float(x.get("contractSize") or 1))
    s, j, _ = http_get("https://api.mexc.com/api/v3/exchangeInfo")
    if j:
        for x in j.get("symbols", []):
            if x.get("quoteAsset") == "USDT" and str(x.get("status")) in ("1", "ENABLED", "TRADING"):
                out["spot"][x["baseAsset"]] = x["symbol"]
    return out

INST_FUNCS = {"binance": inst_binance, "bybit": inst_bybit, "okx": inst_okx,
              "bitget": inst_bitget, "gate": inst_gate, "mexc": inst_mexc}

def bingx_universe():
    s, j, err = http_get("https://open-api.bingx.com/openApi/swap/v2/quote/ticker")
    rows = []
    if j:
        for x in j.get("data") or []:
            sym = x.get("symbol", "")
            if sym.endswith("-USDT"):
                try:
                    qv = float(x.get("quoteVolume") or 0)
                except Exception:
                    qv = 0.0
                rows.append((sym[:-5], qv))
    rows.sort(key=lambda r: -r[1])
    return rows, s, err

# ------------------------------------------------------------------ recorder
class Rec:
    def __init__(self, out):
        self.out = out
        os.makedirs(os.path.join(out, "raw"), exist_ok=True)
        os.makedirs(os.path.join(out, "samples"), exist_ok=True)
        os.makedirs(os.path.join(out, "derived"), exist_ok=True)
        self.files = {}
        self.zs = {}
        self.stat = defaultdict(lambda: {"msgs": 0, "raw_bytes": 0, "zstd_bytes": 0})
        self.coin_stat = defaultdict(lambda: {"msgs": 0, "raw_bytes": 0})
        self.samples = defaultdict(int)
        self.win_bytes = 0
        self.peak_bps = 0.0
        self.total_bytes = 0
        self.total_msgs = 0
        self.errors = defaultdict(int)
        self.err_examples = {}

    def key(self, ex, mkt, cat):
        return f"{ex}|{mkt}|{cat}"

    def write(self, ex, mkt, cat, coin, payload: bytes, ts):
        k = self.key(ex, mkt, cat)
        f = self.files.get(k)
        if f is None:
            f = gzip.open(os.path.join(self.out, "raw", k.replace("|", "__") + ".bin.gz"), "wb", compresslevel=6)
            self.files[k] = f
            if zstd:
                self.zs[k] = zstd.ZstdCompressor(level=3).compressobj()
        rec = int(ts * 1000).to_bytes(8, "big") + len(payload).to_bytes(4, "big") + payload
        f.write(rec)
        st = self.stat[k]
        st["msgs"] += 1
        st["raw_bytes"] += len(payload)
        if zstd:
            st["zstd_bytes"] += len(self.zs[k].compress(rec))
        cs = self.coin_stat[(ex, mkt, cat, coin or "_none")]
        cs["msgs"] += 1
        cs["raw_bytes"] += len(payload)
        self.total_bytes += len(payload)
        self.total_msgs += 1
        self.win_bytes += len(payload)
        if self.samples[k] < 30:
            self.samples[k] += 1
            try:
                txt = payload.decode("utf-8")
            except UnicodeDecodeError:
                txt = "base64:" + base64.b64encode(payload).decode()
            with open(os.path.join(self.out, "samples", k.replace("|", "__") + ".txt"), "a") as sf:
                sf.write(txt[:4000] + "\n")

    def err(self, where, e):
        self.errors[where] += 1
        if where not in self.err_examples:
            self.err_examples[where] = (repr(e) + " | " + traceback.format_exc(limit=2))[:800]

    def finish(self):
        for k, f in self.files.items():
            f.close()
            if zstd:
                self.stat[k]["zstd_bytes"] += len(self.zs[k].flush())
        for k in self.stat:
            p = os.path.join(self.out, "raw", k.replace("|", "__") + ".bin.gz")
            self.stat[k]["gzip_bytes"] = os.path.getsize(p) if os.path.exists(p) else 0


class CsvGz:
    def __init__(self, path, header):
        self.path = path
        self.f = gzip.open(path, "wt", compresslevel=6, newline="")
        self.w = csv.writer(self.f)
        self.w.writerow(header)
        self.rows = 0
        self.raw_bytes = 0

    def row(self, r):
        s = io.StringIO()
        csv.writer(s).writerow(r)
        self.raw_bytes += len(s.getvalue())
        self.w.writerow(r)
        self.rows += 1

    def close(self):
        self.f.close()
        return {"rows": self.rows, "raw_bytes": self.raw_bytes, "gzip_bytes": os.path.getsize(self.path)}

# ------------------------------------------------------------- book state
class Book:
    __slots__ = ("b", "a", "mult", "ts")
    def __init__(self, mult=1.0):
        self.b = {}
        self.a = {}
        self.mult = mult
        self.ts = 0.0

    def replace(self, bids, asks):
        self.b = {float(p): float(q) for p, q in bids}
        self.a = {float(p): float(q) for p, q in asks}

    def delta(self, bids, asks):
        for p, q in bids:
            p, q = float(p), float(q)
            if q == 0:
                self.b.pop(p, None)
            else:
                self.b[p] = q
        for p, q in asks:
            p, q = float(p), float(q)
            if q == 0:
                self.a.pop(p, None)
            else:
                self.a[p] = q

    def best(self):
        if not self.b or not self.a:
            return None, None
        return max(self.b), min(self.a)

def pq(levels):
    """normalise list of levels to [(p,q)] from [[p,q,...]] or [{"p":..,"s":..}]"""
    out = []
    for l in levels or []:
        if isinstance(l, dict):
            out.append((l.get("p"), l.get("s", l.get("size", 0))))
        else:
            out.append((l[0], l[1]))
    return out

# --------------------------------------------------------------- monitor
class Monitor:
    def __init__(self, rec, out):
        self.rec = rec
        self.books = {}          # (ex,mkt,coin) -> Book
        self.mult = {}           # (ex,mkt,coin) -> contract multiplier
        self.trades = defaultdict(lambda: [0, 0.0, 0.0, 0.0])  # (ex,mkt,coin,minute) -> n,buy,sell,max
        self.bbo = CsvGz(os.path.join(out, "derived", "bbo_1s.csv.gz"),
                         ["ts", "ex", "mkt", "coin", "bid", "ask", "spread_bps"])
        self.bands = CsvGz(os.path.join(out, "derived", "bands_10s.csv.gz"),
                           ["ts", "ex", "mkt", "coin", "mid"] +
                           [f"{s}_{b}" for b in BANDS for s in ("bid_usd", "ask_usd")] +
                           ["levels_bid", "levels_ask", "reach_bid_pct", "reach_ask_pct"])
        self.minute = CsvGz(os.path.join(out, "derived", "minute_features.csv.gz"),
                            ["minute_utc", "ex", "mkt", "coin", "n_trades", "buy_usd", "sell_usd", "max_trade_usd"])
        self.oi = CsvGz(os.path.join(out, "derived", "oi_1m.csv.gz"), ["ts", "ex", "coin", "oi_coin"])
        self.reach = defaultdict(list)  # (ex,mkt) -> list of min(reach_bid,reach_ask)

    def book(self, ex, mkt, coin):
        k = (ex, mkt, coin)
        b = self.books.get(k)
        if b is None:
            b = Book(self.mult.get(k, 1.0))
            self.books[k] = b
        return b

    def trade(self, ex, mkt, coin, ts, price, qty, is_buy):
        k = (ex, mkt, coin)
        usd = float(price) * abs(float(qty)) * self.mult.get(k, 1.0)
        a = self.trades[(ex, mkt, coin, int(ts // 60))]
        a[0] += 1
        if is_buy:
            a[1] += usd
        else:
            a[2] += usd
        if usd > a[3]:
            a[3] = usd

    def flush_minutes(self, final=False):
        cur = int(time.time() // 60)
        for k in sorted(list(self.trades.keys()), key=lambda x: x[3]):
            if final or k[3] < cur:
                n, b, s, m = self.trades.pop(k)
                self.minute.row([time.strftime("%Y-%m-%d %H:%M", time.gmtime(k[3] * 60)), k[0], k[1], k[2],
                                 n, round(b, 2), round(s, 2), round(m, 2)])

    def sample_bbo(self, ts):
        for (ex, mkt, coin), bk in self.books.items():
            bb, ba = bk.best()
            if bb is None:
                continue
            mid = (bb + ba) / 2
            self.bbo.row([int(ts), ex, mkt, coin, bb, ba, round((ba - bb) / mid * 1e4, 2)])

    def sample_bands(self, ts):
        for (ex, mkt, coin), bk in self.books.items():
            bb, ba = bk.best()
            if bb is None:
                continue
            mid = (bb + ba) / 2
            row = [int(ts), ex, mkt, coin, mid]
            for band in BANDS:
                lo, hi = mid * (1 - band / 100), mid * (1 + band / 100)
                bu = sum(p * q for p, q in bk.b.items() if p >= lo) * bk.mult
                au = sum(p * q for p, q in bk.a.items() if p <= hi) * bk.mult
                row += [round(bu, 2), round(au, 2)]
            rb = (mid - min(bk.b)) / mid * 100
            ra = (max(bk.a) - mid) / mid * 100
            row += [len(bk.b), len(bk.a), round(rb, 3), round(ra, 3)]
            self.bands.row(row)
            self.reach[(ex, mkt)].append(min(rb, ra))

    def close(self):
        self.flush_minutes(final=True)
        return {"bbo_1s": self.bbo.close(), "bands_10s": self.bands.close(),
                "minute_features": self.minute.close(), "oi_1m": self.oi.close()}

# ---------------------------------------------------------- connection specs
class Spec:
    def __init__(self, ex, mkt, url, subs, ping_msg=None, ping_every=20, sym2coin=None, handler=None):
        self.ex, self.mkt, self.url, self.subs = ex, mkt, url, subs
        self.ping_msg, self.ping_every = ping_msg, ping_every
        self.sym2coin = sym2coin or {}
        self.handler = handler
        self.name = f"{ex}_{mkt}_{abs(hash(url + str(subs))) % 10000}"

def chunks(lst, n):
    for i in range(0, len(lst), n):
        yield lst[i:i + n]

# ---- handlers: return (category, symbol); may update monitor state ----
def h_binance(spec, mon, j, ts):
    stream = j.get("stream", "")
    d = j.get("data") or {}
    sym = stream.split("@")[0].upper()
    coin = spec.sym2coin.get(sym)
    if "@aggTrade" in stream or stream.endswith("@trade"):
        mon.trade(spec.ex, spec.mkt, coin, ts, d["p"], d["q"], not d["m"])
        return "trades", sym
    if "@bookTicker" in stream:
        return "bbo", sym
    if "@depth20" in stream:
        mon.book(spec.ex, spec.mkt, coin).replace(d.get("b", d.get("bids", [])), d.get("a", d.get("asks", [])))
        return "depth_top", sym
    if "@depth@" in stream or stream.endswith("@depth"):
        return "depth_raw", sym
    if "markPrice" in stream or "forceOrder" in stream:
        return "meta", sym
    return "other", sym

def h_bybit(spec, mon, j, ts):
    topic = j.get("topic")
    if not topic:
        return "control", None
    sym = topic.split(".")[-1]
    coin = spec.sym2coin.get(sym)
    d = j.get("data")
    if topic.startswith("publicTrade"):
        for t in d or []:
            mon.trade(spec.ex, spec.mkt, coin, ts, t["p"], t["v"], t["S"] == "Buy")
        return "trades", sym
    if topic.startswith("orderbook.1."):
        return "bbo", sym
    if topic.startswith("orderbook.50."):
        bk = mon.book(spec.ex, spec.mkt, coin)
        if j.get("type") == "snapshot":
            bk.replace(d.get("b", []), d.get("a", []))
        else:
            bk.delta(d.get("b", []), d.get("a", []))
        return "depth_top", sym
    if topic.startswith("orderbook."):
        return "depth_raw", sym
    return "meta", sym

def h_okx(spec, mon, j, ts):
    arg = j.get("arg")
    if not arg or "data" not in j:
        return "control", None
    ch = arg.get("channel")
    sym = arg.get("instId")
    data = j.get("data") or []
    if ch == "liquidation-orders":
        sym = data[0].get("instId") if data else None
        return "meta", sym
    coin = spec.sym2coin.get(sym)
    if ch == "trades":
        for t in data:
            mon.trade(spec.ex, spec.mkt, coin, ts, t["px"], t["sz"], t["side"] == "buy")
        return "trades", sym
    if ch == "bbo-tbt":
        return "bbo", sym
    if ch == "books5":
        return "depth_top", sym
    if ch == "books":
        bk = mon.book(spec.ex, spec.mkt, coin)
        for d in data:
            if j.get("action") == "snapshot":
                bk.replace(pq(d.get("bids")), pq(d.get("asks")))
            else:
                bk.delta(pq(d.get("bids")), pq(d.get("asks")))
        return "depth_raw", sym
    return "meta", sym

def h_bitget(spec, mon, j, ts):
    arg = j.get("arg")
    if not arg or "data" not in j:
        return "control", None
    ch = arg.get("channel")
    sym = arg.get("instId")
    coin = spec.sym2coin.get(sym)
    data = j.get("data") or []
    if ch == "trade":
        for t in data:
            mon.trade(spec.ex, spec.mkt, coin, ts, t["price"], t["size"], t["side"] == "buy")
        return "trades", sym
    if ch == "books1":
        return "bbo", sym
    if ch == "books15":
        for d in data:
            mon.book(spec.ex, spec.mkt, coin).replace(pq(d.get("bids")), pq(d.get("asks")))
        return "depth_top", sym
    if ch == "books":
        return "depth_raw", sym
    return "meta", sym

def h_gate(spec, mon, j, ts):
    ch = j.get("channel", "")
    if j.get("event") != "update" and j.get("event") != "all":
        return "control", None
    r = j.get("result")
    first = r[0] if isinstance(r, list) and r else r
    sym = None
    if isinstance(first, dict):
        sym = first.get("contract") or first.get("s") or first.get("currency_pair") or first.get("c")
    coin = spec.sym2coin.get(sym)
    if ch.endswith(".trades"):
        for t in (r if isinstance(r, list) else [r]):
            if spec.mkt == "fut":
                sz = float(t["size"])
                mon.trade(spec.ex, spec.mkt, coin, ts, t["price"], abs(sz), sz > 0)
            else:
                mon.trade(spec.ex, spec.mkt, coin, ts, t["price"], t["amount"], t["side"] == "buy")
        return "trades", sym
    if ch.endswith(".book_ticker"):
        return "bbo", sym
    if ch.endswith(".order_book"):
        if isinstance(first, dict) and ("bids" in first or "asks" in first):
            mon.book(spec.ex, spec.mkt, coin).replace(pq(first.get("bids")), pq(first.get("asks")))
        return "depth_top", sym
    if ch.endswith(".order_book_update"):
        return "depth_raw", sym
    return "meta", sym

def h_mexc_fut(spec, mon, j, ts):
    ch = j.get("channel", "")
    sym = j.get("symbol")
    coin = spec.sym2coin.get(sym)
    d = j.get("data")
    if ch == "push.deal":
        for t in (d if isinstance(d, list) else [d]):
            mon.trade(spec.ex, spec.mkt, coin, ts, t["p"], t["v"], int(t["T"]) == 1)
        return "trades", sym
    if ch == "push.depth.full":
        mon.book(spec.ex, spec.mkt, coin).replace(pq(d.get("bids")), pq(d.get("asks")))
        return "depth_top", sym
    if ch == "push.depth":
        return "depth_raw", sym
    if ch == "push.ticker":
        return "meta", sym
    return "control", sym

MEXC_SPOT_CATS = [(b"aggre.deals", "trades"), (b"bookTicker", "bbo"),
                  (b"limit.depth", "depth_top"), (b"aggre.depth", "depth_raw")]

def build_specs(sel, inst):
    """sel: list of coin dicts; inst: exchange->instrument maps (reachable only)."""
    specs = []
    def syms(ex, mkt):
        m = {}
        for c in sel:
            base = c["coin"]
            if mkt == "fut" and base in inst[ex]["fut"]:
                m[inst[ex]["fut"][base][0]] = base
            if mkt == "spot" and base in inst[ex]["spot"]:
                m[inst[ex]["spot"][base]] = base
        return m

    if "binance" in inst:
        for mkt, host, tr in (("fut", "wss://fstream.binance.com", "aggTrade"), ("spot", "wss://stream.binance.com:9443", "trade")):
            m = syms("binance", mkt)
            if not m:
                continue
            st = []
            for s in m:
                l = s.lower()
                st += [f"{l}@{tr}", f"{l}@bookTicker", f"{l}@depth20@100ms", f"{l}@depth@100ms"]
                if mkt == "fut":
                    st += [f"{l}@markPrice@1s", f"{l}@forceOrder"]
            specs.append(Spec("binance", mkt, f"{host}/stream?streams=" + "/".join(st), [], None, 0, m, h_binance))

    if "bybit" in inst:
        for mkt, path in (("fut", "linear"), ("spot", "spot")):
            m = syms("bybit", mkt)
            if not m:
                continue
            topics = []
            for s in m:
                topics += [f"publicTrade.{s}", f"orderbook.1.{s}", f"orderbook.50.{s}", f"orderbook.200.{s}", f"tickers.{s}"]
                if mkt == "fut":
                    topics.append(f"allLiquidation.{s}")
            subs = [json.dumps({"op": "subscribe", "args": c}) for c in chunks(topics, 10)]
            specs.append(Spec("bybit", mkt, f"wss://stream.bybit.com/v5/public/{path}", subs,
                              json.dumps({"op": "ping"}), 20, m, h_bybit))

    if "okx" in inst:
        for mkt in ("fut", "spot"):
            m = syms("okx", mkt)
            if not m:
                continue
            args = []
            for s in m:
                args += [{"channel": c, "instId": s} for c in ("trades", "bbo-tbt", "books5", "books", "tickers")]
                if mkt == "fut":
                    args += [{"channel": "open-interest", "instId": s}, {"channel": "funding-rate", "instId": s}]
            if mkt == "fut":
                args.append({"channel": "liquidation-orders", "instType": "SWAP"})
            subs = [json.dumps({"op": "subscribe", "args": c}) for c in chunks(args, 20)]
            specs.append(Spec("okx", mkt, "wss://ws.okx.com:8443/ws/v5/public", subs, "ping", 25, m, h_okx))

    if "bitget" in inst:
        for mkt, it in (("fut", "USDT-FUTURES"), ("spot", "SPOT")):
            m = syms("bitget", mkt)
            if not m:
                continue
            args = []
            for s in m:
                args += [{"instType": it, "channel": c, "instId": s} for c in ("trade", "books1", "books15", "books", "ticker")]
            subs = [json.dumps({"op": "subscribe", "args": c}) for c in chunks(args, 20)]
            specs.append(Spec("bitget", mkt, "wss://ws.bitget.com/v2/ws/public", subs, "ping", 30, m, h_bitget))

    if "gate" in inst:
        m = syms("gate", "fut")
        if m:
            cs = list(m)
            subs = []
            t = lambda: int(time.time())
            for ch in ("futures.trades", "futures.book_ticker", "futures.tickers", "futures.public_liquidates"):
                subs.append({"channel": ch, "event": "subscribe", "payload": cs})
            for c in cs:
                subs.append({"channel": "futures.order_book", "event": "subscribe", "payload": [c, "20", "0"]})
                subs.append({"channel": "futures.order_book_update", "event": "subscribe", "payload": [c, "100ms", "100"]})
            specs.append(Spec("gate", "fut", "wss://fx-ws.gateio.ws/v4/ws/usdt", subs,
                              {"channel": "futures.ping"}, 20, m, h_gate))
        m = syms("gate", "spot")
        if m:
            cs = list(m)
            subs = []
            for ch in ("spot.trades", "spot.book_ticker", "spot.tickers"):
                subs.append({"channel": ch, "event": "subscribe", "payload": cs})
            for c in cs:
                subs.append({"channel": "spot.order_book", "event": "subscribe", "payload": [c, "20", "100ms"]})
                subs.append({"channel": "spot.order_book_update", "event": "subscribe", "payload": [c, "100ms"]})
            specs.append(Spec("gate", "spot", "wss://api.gateio.ws/ws/v4/", subs,
                              {"channel": "spot.ping"}, 20, m, h_gate))

    if "mexc" in inst:
        m = syms("mexc", "fut")
        if m:
            subs = []
            for s in m:
                subs += [json.dumps({"method": "sub.deal", "param": {"symbol": s}}),
                         json.dumps({"method": "sub.ticker", "param": {"symbol": s}}),
                         json.dumps({"method": "sub.depth.full", "param": {"symbol": s, "limit": 20}}),
                         json.dumps({"method": "sub.depth", "param": {"symbol": s}})]
            specs.append(Spec("mexc", "fut", "wss://contract.mexc.com/edge", subs,
                              json.dumps({"method": "ping"}), 15, m, h_mexc_fut))
        m = syms("mexc", "spot")
        if m:
            for grp in chunks(list(m), 7):   # max 30 subscriptions per connection
                params = []
                for s in grp:
                    params += [f"spot@public.aggre.deals.v3.api.pb@100ms@{s}",
                               f"spot@public.aggre.bookTicker.v3.api.pb@100ms@{s}",
                               f"spot@public.limit.depth.v3.api.pb@{s}@20",
                               f"spot@public.aggre.depth.v3.api.pb@100ms@{s}"]
                subs = [json.dumps({"method": "SUBSCRIPTION", "params": params})]
                specs.append(Spec("mexc", "spot", "wss://wbs-api.mexc.com/ws", subs,
                                  json.dumps({"method": "PING"}), 20, {s: m[s] for s in grp}, None))
    return specs

# --------------------------------------------------------------- runtime
def handle(spec, mon, rec, raw, ts):
    payload = raw if isinstance(raw, (bytes, bytearray)) else raw.encode("utf-8")
    payload = bytes(payload)
    cat, sym = "other", None
    if isinstance(raw, (bytes, bytearray)) and spec.handler is None:
        # MEXC spot protobuf: classify by channel substring, coin by symbol substring
        for needle, c in MEXC_SPOT_CATS:
            if needle in payload:
                cat = c
                break
        for s in spec.sym2coin:
            if s.encode() in payload:
                sym = s
                break
    else:
        try:
            txt = raw if isinstance(raw, str) else payload.decode("utf-8")
            if not txt.startswith("{"):
                cat = "control"
            else:
                j = json.loads(txt)
                if spec.handler is None:
                    cat = "control"
                else:
                    cat, sym = spec.handler(spec, mon, j, ts)
        except Exception as e:
            rec.err(f"parse_{spec.ex}_{spec.mkt}", e)
            cat = "other"
    coin = spec.sym2coin.get(sym) if sym else None
    if coin is None and sym:
        coin = "_other"
    rec.write(spec.ex, spec.mkt, cat, coin, payload, ts)

async def ping_loop(ws, spec):
    while True:
        await asyncio.sleep(spec.ping_every)
        msg = spec.ping_msg
        if isinstance(msg, dict):
            msg = json.dumps(dict(msg, time=int(time.time())))
        await ws.send(msg)

async def run_conn(spec, mon, rec, stop, conn_stats):
    st = conn_stats[spec.name] = {"ex": spec.ex, "mkt": spec.mkt, "connects": 0, "errors": 0, "last_error": None,
                                  "n_subs": len(spec.subs), "coins": sorted(set(spec.sym2coin.values()))}
    backoff = 2
    while not stop.is_set():
        try:
            async with websockets.connect(spec.url, max_size=None, ping_interval=20, ping_timeout=30,
                                          open_timeout=20, close_timeout=5) as ws:
                st["connects"] += 1
                backoff = 2
                for m in spec.subs:
                    if isinstance(m, dict):
                        m = json.dumps(dict(m, time=int(time.time())))
                    await ws.send(m)
                    await asyncio.sleep(0.15)
                pinger = asyncio.create_task(ping_loop(ws, spec)) if spec.ping_msg else None
                try:
                    while not stop.is_set():
                        try:
                            raw = await asyncio.wait_for(ws.recv(), timeout=5)
                        except asyncio.TimeoutError:
                            continue
                        handle(spec, mon, rec, raw, time.time())
                finally:
                    if pinger:
                        pinger.cancel()
        except Exception as e:
            st["errors"] += 1
            st["last_error"] = repr(e)[:300]
            if stop.is_set():
                break
            await asyncio.sleep(backoff)
            backoff = min(backoff * 2, 60)

async def samplers(mon, rec, stop, t0, perf, oi_syms, out, summary_fn):
    last10 = time.time()
    lagmax = 0.0
    lags = []
    last_oi = 0
    last_sum = time.time()
    cpu0 = resource.getrusage(resource.RUSAGE_SELF)
    cpu0 = cpu0.ru_utime + cpu0.ru_stime
    while not stop.is_set():
        t = time.time()
        await asyncio.sleep(1)
        lag = time.time() - t - 1
        lags.append(lag)
        lagmax = max(lagmax, lag)
        now = time.time()
        try:
            mon.sample_bbo(now)
            if now - last10 >= 10:
                bps = rec.win_bytes / (now - last10)
                rec.peak_bps = max(rec.peak_bps, bps)
                rec.win_bytes = 0
                last10 = now
                mon.sample_bands(now)
            if int(now // 60) != last_oi:
                last_oi = int(now // 60)
                mon.flush_minutes()
                for coin, sym in oi_syms.items():
                    s, j, _ = await asyncio.to_thread(http_get, f"https://fapi.binance.com/fapi/v1/openInterest?symbol={sym}", 10)
                    if j and "openInterest" in j:
                        mon.oi.row([int(now), "binance", coin, j["openInterest"]])
            if now - last_sum >= 300:
                last_sum = now
                summary_fn(partial=True)
        except Exception as e:
            rec.err("sampler", e)
    ru = resource.getrusage(resource.RUSAGE_SELF)
    perf["cpu_sec"] = ru.ru_utime + ru.ru_stime - cpu0
    perf["max_rss_mb"] = round(ru.ru_maxrss / 1024, 1)
    perf["loop_lag_max_sec"] = round(lagmax, 3)
    perf["loop_lag_avg_sec"] = round(sum(lags) / max(len(lags), 1), 4)

def pick_coins(universe, inst, n_liq=2, n_mid=4, n_small=4):
    futs = [ex for ex in inst if inst[ex]["fut"]]
    rows = []
    for coin, qv in universe:
        pres = [ex for ex in futs if coin in inst[ex]["fut"]]
        rows.append((coin, qv, pres))
    need = len(futs)
    cand = [r for r in rows if len(r[2]) >= need and r[0] not in ("BTC", "ETH")]
    if len(cand) < 40:
        cand = [r for r in rows if len(r[2]) >= max(need - 1, 1) and r[0] not in ("BTC", "ETH")]
    n = len(cand)
    def take(lo, hi, k):
        seg = cand[int(n * lo):max(int(n * hi), int(n * lo) + k)]
        if len(seg) <= k:
            return seg
        step = len(seg) / k
        return [seg[int(i * step)] for i in range(k)]
    sel = []
    for tier, (lo, hi, k) in (("liquid", (0.0, 0.03, n_liq)), ("mid", (0.40, 0.55, n_mid)), ("small", (0.80, 0.92, n_small))):
        for c in take(lo, hi, k):
            sel.append({"coin": c[0], "tier": tier, "bingx_quote_vol_24h": c[1], "fut_exchanges": c[2]})
    return sel, rows

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--minutes", type=float, default=60)
    ap.add_argument("--out", default="out/ws_benchmark")
    ap.add_argument("--coins", default="")
    ap.add_argument("--exchanges", default="binance,bybit,okx,bitget,gate,mexc")
    a = ap.parse_args()
    out = a.out
    os.makedirs(out, exist_ok=True)
    t_start = time.time()
    summary = {"started_utc": time.strftime("%Y-%m-%d %H:%M:%S", time.gmtime(t_start)),
               "minutes_planned": a.minutes, "zstd_available": bool(zstd)}

    print("probing exchanges ...", flush=True)
    probes = {}
    for k, u in PROBES.items():
        s, j, err = http_get(u, 15)
        probes[k] = {"http": s, "error": err}
        print(f"  {k:13s} {s} {err or ''}", flush=True)
    summary["probes"] = probes

    universe, ust, uerr = bingx_universe()
    summary["bingx_universe_size"] = len(universe)
    if not universe:
        summary["fatal"] = f"BingX ticker unavailable: {ust} {uerr}"
        json.dump(summary, open(os.path.join(out, "summary.json"), "w"), indent=1)
        print(summary["fatal"]); sys.exit(1)

    inst = {}
    inst_counts = {}
    for ex in a.exchanges.split(","):
        try:
            r = INST_FUNCS[ex]()
        except Exception as e:
            r = {"fut": {}, "spot": {}}
            print(f"  instruments {ex} failed: {e!r}")
        inst_counts[ex] = {"fut": len(r["fut"]), "spot": len(r["spot"])}
        if r["fut"] or r["spot"]:
            inst[ex] = r
        print(f"  instruments {ex}: fut {len(r['fut'])} spot {len(r['spot'])}", flush=True)
    summary["instrument_counts"] = inst_counts
    summary["exchanges_used"] = sorted(inst)

    if a.coins:
        qv = dict(universe)
        sel = [{"coin": c.strip(), "tier": "manual", "bingx_quote_vol_24h": qv.get(c.strip(), 0),
                "fut_exchanges": [ex for ex in inst if c.strip() in inst[ex]["fut"]]} for c in a.coins.split(",")]
        _, rows = pick_coins(universe, inst)
    else:
        sel, rows = pick_coins(universe, inst)
    rank = {c: i + 1 for i, (c, _) in enumerate(universe)}
    for c in sel:
        c["bingx_rank"] = rank.get(c["coin"])
        c["spot_exchanges"] = [ex for ex in inst if c["coin"] in inst[ex]["spot"]]
    summary["coins"] = sel
    print("coins:", [(c["coin"], c["tier"]) for c in sel], flush=True)
    with open(os.path.join(out, "universe.csv"), "w", newline="") as f:
        w = csv.writer(f)
        w.writerow(["rank", "coin", "bingx_quote_vol_24h"] + [f"{ex}_fut" for ex in inst] + [f"{ex}_spot" for ex in inst])
        for i, (coin, qv, pres) in enumerate(rows):
            w.writerow([i + 1, coin, round(qv)] + [int(coin in inst[ex]["fut"]) for ex in inst] +
                       [int(coin in inst[ex]["spot"]) for ex in inst])

    rec = Rec(out)
    mon = Monitor(rec, out)
    for ex in inst:
        for c in sel:
            if c["coin"] in inst[ex]["fut"]:
                mon.mult[(ex, "fut", c["coin"])] = inst[ex]["fut"][c["coin"]][1]
    specs = build_specs(sel, inst)
    summary["connections_planned"] = len(specs)
    oi_syms = {c["coin"]: inst["binance"]["fut"][c["coin"]][0] for c in sel
               if "binance" in inst and c["coin"] in inst["binance"]["fut"]}

    conn_stats, perf = {}, {}
    t0 = [time.time()]

    def write_summary(partial=False):
        dur = time.time() - t0[0]
        s = dict(summary)
        s["partial"] = partial
        s["duration_sec"] = round(dur, 1)
        s["connections"] = conn_stats
        s["errors"] = dict(rec.errors)
        s["error_examples"] = rec.err_examples
        s["total_msgs"] = rec.total_msgs
        s["total_raw_bytes"] = rec.total_bytes
        s["avg_in_bytes_per_sec"] = round(rec.total_bytes / max(dur, 1), 1)
        s["peak_in_bytes_per_sec_10s"] = round(rec.peak_bps, 1)
        s["perf"] = perf
        streams = {}
        for k, v in rec.stat.items():
            ex, mkt, cat = k.split("|")
            vv = dict(v)
            h = 3600 / max(dur, 1)
            vv["raw_mb_per_hour"] = round(v["raw_bytes"] * h / 1e6, 3)
            if "gzip_bytes" in v:
                vv["gzip_mb_per_hour"] = round(v["gzip_bytes"] * h / 1e6, 3)
            if zstd:
                vv["zstd_mb_per_hour"] = round(v["zstd_bytes"] * h / 1e6, 3)
            streams[k] = vv
        s["streams"] = streams
        s["band_reach_pct_median_by_exchange"] = {
            f"{ex}|{mkt}": round(sorted(v)[len(v) // 2], 3) for (ex, mkt), v in mon.reach.items() if v}
        json.dump(s, open(os.path.join(out, "summary.json"), "w"), indent=1, default=str)
        return s

    async def runner():
        stop = asyncio.Event()
        t0[0] = time.time()
        tasks = [asyncio.create_task(run_conn(sp, mon, rec, stop, conn_stats)) for sp in specs]
        tasks.append(asyncio.create_task(samplers(mon, rec, stop, t0[0], perf, oi_syms, out, write_summary)))
        await asyncio.sleep(a.minutes * 60)
        stop.set()
        await asyncio.wait(tasks, timeout=30)
        for t in tasks:
            t.cancel()

    print(f"recording {a.minutes} min on {len(specs)} connections ...", flush=True)
    asyncio.run(runner())
    rec.finish()
    summary["derived"] = mon.close()
    s = write_summary(partial=False)
    dur = s["duration_sec"]

    # per-coin breakdown (raw bytes) for extrapolation by liquidity
    with open(os.path.join(out, "per_coin.csv"), "w", newline="") as f:
        w = csv.writer(f)
        w.writerow(["ex", "mkt", "cat", "coin", "msgs", "raw_bytes", "raw_mb_per_hour"])
        for (ex, mkt, cat, coin), v in sorted(rec.coin_stat.items()):
            w.writerow([ex, mkt, cat, coin, v["msgs"], v["raw_bytes"], round(v["raw_bytes"] * 3600 / max(dur, 1) / 1e6, 4)])

    # README
    L = [f"# WS benchmark {summary['started_utc']} UTC", "",
         f"Duration: {dur/60:.1f} min. Exchanges used: {', '.join(summary['exchanges_used'])}. "
         f"zstd: {'yes' if zstd else 'no'}.", "",
         "## Reachability", "", "| probe | http | error |", "|---|---|---|"]
    for k, v in probes.items():
        L.append(f"| {k} | {v['http']} | {(v['error'] or '')[:80]} |")
    L += ["", "## Coins", "", "| coin | tier | BingX rank | BingX 24h quote vol | fut exchanges | spot exchanges |", "|---|---|---|---|---|---|"]
    for c in sel:
        L.append(f"| {c['coin']} | {c['tier']} | {c.get('bingx_rank')} | {round(c['bingx_quote_vol_24h'])} | "
                 f"{','.join(c['fut_exchanges'])} | {','.join(c['spot_exchanges'])} |")
    L += ["", "## Streams (MB per hour for these coins)", "",
          "| exchange | market | category | msgs | raw MB/h | gzip MB/h | zstd MB/h |", "|---|---|---|---|---|---|---|"]
    for k in sorted(s["streams"]):
        v = s["streams"][k]
        ex, mkt, cat = k.split("|")
        L.append(f"| {ex} | {mkt} | {cat} | {v['msgs']} | {v['raw_mb_per_hour']} | {v.get('gzip_mb_per_hour')} | {v.get('zstd_mb_per_hour')} |")
    tot = defaultdict(lambda: [0.0, 0.0])
    for k, v in s["streams"].items():
        cat = k.split("|")[2]
        tot[cat][0] += v["raw_mb_per_hour"]
        tot[cat][1] += v.get("gzip_mb_per_hour") or 0
    L += ["", "## Totals by category (all exchanges, these coins)", "", "| category | raw MB/h | gzip MB/h | raw GB/day | gzip GB/day |", "|---|---|---|---|---|"]
    for cat in CATS:
        if cat in tot:
            r, g = tot[cat]
            L.append(f"| {cat} | {r:.2f} | {g:.2f} | {r*24/1000:.3f} | {g*24/1000:.3f} |")
    L += ["", "## Derived layers", "", "| file | rows | raw bytes | gzip bytes |", "|---|---|---|---|"]
    for k, v in summary["derived"].items():
        L.append(f"| {k} | {v['rows']} | {v['raw_bytes']} | {v['gzip_bytes']} |")
    L += ["", "## Runtime", "",
          f"- messages: {s['total_msgs']}, avg in {s['avg_in_bytes_per_sec']/1e3:.1f} KB/s, peak 10s {s['peak_in_bytes_per_sec_10s']/1e3:.1f} KB/s",
          f"- CPU: {perf.get('cpu_sec', 0):.0f} s over {dur:.0f} s ({100*perf.get('cpu_sec', 0)/max(dur,1):.1f}% of one core), max RSS {perf.get('max_rss_mb')} MB",
          f"- event-loop lag avg {perf.get('loop_lag_avg_sec')} s, max {perf.get('loop_lag_max_sec')} s",
          f"- parse errors: {dict(rec.errors)}", "",
          "## Connections", "", "| conn | connects | errors | last error |", "|---|---|---|---|"]
    for k, v in conn_stats.items():
        L.append(f"| {k} | {v['connects']} | {v['errors']} | {(v['last_error'] or '')[:100]} |")
    L += ["", "Raw files (raw/*.bin.gz) are NOT committed; record format: 8-byte ts ms, 4-byte length, payload.",
          "samples/ holds the first 30 messages of each stream (text, or base64 for protobuf)."]
    open(os.path.join(out, "README.md"), "w").write("\n".join(L) + "\n")
    print("\n".join(L))

if __name__ == "__main__":
    main()
