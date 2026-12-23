/**
 * Stealth live: trade WebSockets of every reachable exchange (exchanges.ts) for all BingX coins, folded into
 * per-minute buckets per exchange and market (spot and futures kept apart).
 *
 * Per minute and per exchange: trades, aggressive buy / sell USD, the largest trade, OHLC, and the «large» market
 * orders = trades at or above the coin's own 99.5th percentile on that exchange and market over the last 3 days
 * (a log histogram per day; kept in stealth_live_daily so a restart does not reset it).
 */
import { logger } from "../logger.js";
import { cpu } from "./cpu.js";
import { ADAPTERS, refreshKrwRate, toUsd, type Adapter, type ExId, type Inst, type Market, type Trade } from "./exchanges.js";

export interface ExMin {
  n: number;
  buy: number;
  sell: number;
  max: number;
  bbN: number;
  bbU: number;
  bsN: number;
  bsU: number;
  o: number;
  h: number;
  l: number;
  c: number;
}
export interface MarketMin extends ExMin {
  byEx: Record<string, ExMin>;
  /** Exchange whose prices are used for o/h/l/c (BingX futures when it traded). */
  priceEx: string | null;
}
export interface CoinMin {
  spot: MarketMin | null;
  fut: MarketMin | null;
}

export interface AdapterStatus {
  ex: ExId;
  market: Market;
  instruments: number;
  connections: number;
  open: number;
  tradesLastMin: number;
  framesLastMin: number;
  reconnects: number;
  lastError: string | null;
  lastErrorAt: number | null;
  discoveredAt: number | null;
}

const MIN = 60_000;
const DAY = 86_400_000;
/** Log histogram of trade sizes in USD: bucket i covers [1.25^i, 1.25^(i+1)). */
const HB = 110;
const LOGB = Math.log(1.25);
const BIG_Q = 0.995;
const BIG_MIN_TRADES = 300;
const BIG_DAYS = 3;
const WATCHDOG_MS = 120_000;

const newEx = (): ExMin => ({ n: 0, buy: 0, sell: 0, max: 0, bbN: 0, bbU: 0, bsN: 0, bsU: 0, o: 0, h: 0, l: Infinity, c: 0 });

type Key = string; // `${ex}|${market}|${coin}`
const keyOf = (ex: string, market: Market, coin: string): Key => `${ex}|${market}|${coin}`;

/** Open minute buckets per key and minute. */
const buckets = new Map<Key, Map<number, ExMin>>();
/** Trade-size histograms per key and UTC day. */
const hist = new Map<Key, Map<number, Float64Array>>();
/** 99.5th-percentile trade USD per key (null until enough trades). */
const bigThreshold = new Map<Key, number>();
let lateTrades = 0;
/**
 * Fallback large-trade size per coin while its own history on an exchange is short (fewer than BIG_MIN_TRADES trades
 * in 3 days): set by the runner from the market cap and the coin's normal turnover.
 */
const fallbackBig = new Map<string, number>();
export function setFallbackBig(coin: string, usd: number | null): void {
  if (usd != null && usd > 0) fallbackBig.set(coin, usd);
  else fallbackBig.delete(coin);
}
/** High / low traded per key since the last book snapshot of that key (filled vs cancelled between two snapshots). */
const rangeSince = new Map<Key, { h: number; l: number }>();
export function takeRange(ex: string, market: Market, coin: string): { h: number; l: number } | null {
  const k = keyOf(ex, market, coin);
  const r = rangeSince.get(k) ?? null;
  rangeSince.delete(k);
  return r;
}
/** Same, per live book update (book/lite-books.ts): traded range since the previous update of that book. */
const rangeLive = new Map<Key, { h: number; l: number }>();
export function takeLiveRange(ex: string, market: Market, coin: string): { h: number; l: number } | null {
  const k = keyOf(ex, market, coin);
  const r = rangeLive.get(k) ?? null;
  rangeLive.delete(k);
  return r;
}
/** Last time each adapter had a connection not open (reconnecting / failed). */
const downAt = new Map<string, number>();

const status = new Map<string, AdapterStatus>();
const instByAdapter = new Map<string, Map<string, Inst>>(); // adapterKey → sym → inst
const sockets = new Map<string, { close: () => void }[]>();
const tradeCount = new Map<string, number>();
const frameCount = new Map<string, number>();
let started = false;

const adKey = (a: { ex: string; market: Market }) => `${a.ex}|${a.market}`;

export function getAdapterStatus(): AdapterStatus[] {
  return [...status.values()];
}
export function getInstruments(): Inst[] {
  const out: Inst[] = [];
  for (const m of instByAdapter.values()) out.push(...m.values());
  return out;
}
export function getLateTrades(): number {
  return lateTrades;
}

function histAdd(key: Key, usd: number, day: number): void {
  let days = hist.get(key);
  if (!days) {
    days = new Map();
    hist.set(key, days);
  }
  let h = days.get(day);
  if (!h) {
    h = new Float64Array(HB);
    days.set(day, h);
  }
  const i = usd < 1 ? 0 : Math.min(HB - 1, Math.floor(Math.log(usd) / LOGB));
  h[i] = (h[i] ?? 0) + 1;
}

/** Recomputes the large-trade thresholds from the last BIG_DAYS days plus today; drops older days. */
export function recomputeBigThresholds(now = Date.now()): void {
  const today = Math.floor(now / DAY);
  for (const [key, days] of hist) {
    const sum = new Float64Array(HB);
    let total = 0;
    for (const [d, h] of days) {
      if (d < today - BIG_DAYS) {
        days.delete(d);
        continue;
      }
      for (let i = 0; i < HB; i++) {
        sum[i] = (sum[i] ?? 0) + (h[i] ?? 0);
        total += h[i] ?? 0;
      }
    }
    if (total < BIG_MIN_TRADES) {
      bigThreshold.delete(key);
      continue;
    }
    let acc = 0;
    const target = total * BIG_Q;
    for (let i = 0; i < HB; i++) {
      acc += sum[i] ?? 0;
      if (acc >= target) {
        bigThreshold.set(key, Math.pow(1.25, i));
        break;
      }
    }
  }
}

export function getBigThreshold(ex: string, market: Market, coin: string): number | null {
  return bigThreshold.get(keyOf(ex, market, coin)) ?? null;
}

/** Histograms of one UTC day, per key, for persistence. */
export function exportHist(day: number): Map<string, Map<string, number[]>> {
  const out = new Map<string, Map<string, number[]>>(); // coin → key → counts
  for (const [key, days] of hist) {
    const h = days.get(day);
    if (!h) continue;
    const coin = key.split("|")[2]!;
    let m = out.get(coin);
    if (!m) {
      m = new Map();
      out.set(coin, m);
    }
    m.set(key, Array.from(h));
  }
  return out;
}
export function importHist(day: number, byKey: Record<string, number[]>): void {
  for (const [key, counts] of Object.entries(byKey)) {
    if (!Array.isArray(counts) || counts.length !== HB) continue;
    let days = hist.get(key);
    if (!days) {
      days = new Map();
      hist.set(key, days);
    }
    const cur = days.get(day) ?? new Float64Array(HB);
    // Keep the larger count per bucket: the stored copy and the live one may overlap.
    for (let i = 0; i < HB; i++) cur[i] = Math.max(cur[i] ?? 0, Number(counts[i]) || 0);
    days.set(day, cur);
  }
}

function onTrade(inst: Inst, t: Trade): void {
  const price = toUsd(t.price, inst.quote);
  if (!(price > 0)) return;
  const qty = t.qty * inst.mult;
  const usd = price * qty;
  if (!(usd > 0)) return;
  const now = Date.now();
  // Exchange clocks: a trade time far from ours is taken at our time.
  const ts = Math.abs(t.ts - now) < 2 * MIN ? t.ts : now;
  const m = Math.floor(ts / MIN);
  if (m < flushedThrough + 1) {
    lateTrades++;
    return;
  }
  const key = keyOf(inst.ex, inst.market, inst.coin);
  let mm = buckets.get(key);
  if (!mm) {
    mm = new Map();
    buckets.set(key, mm);
  }
  let b = mm.get(m);
  if (!b) {
    b = newEx();
    b.o = price;
    mm.set(m, b);
  }
  b.n++;
  if (t.buy) b.buy += usd;
  else b.sell += usd;
  if (usd > b.max) b.max = usd;
  if (price > b.h) b.h = price;
  if (price < b.l) b.l = price;
  b.c = price;
  const thr = bigThreshold.get(key) ?? fallbackBig.get(inst.coin);
  const rg = rangeSince.get(key);
  if (rg) {
    if (price > rg.h) rg.h = price;
    if (price < rg.l) rg.l = price;
  } else rangeSince.set(key, { h: price, l: price });
  const rl = rangeLive.get(key);
  if (rl) {
    if (price > rl.h) rl.h = price;
    if (price < rl.l) rl.l = price;
  } else rangeLive.set(key, { h: price, l: price });
  if (thr != null && usd >= thr) {
    if (t.buy) {
      b.bbN++;
      b.bbU += usd;
    } else {
      b.bsN++;
      b.bsU += usd;
    }
  }
  histAdd(key, usd, Math.floor(ts / DAY));
}

/** Feeds one trade (used by the sockets; exported for offline checks). */
export const ingestTrade = onTrade;

/** Minute index fully flushed (trades for it or earlier are dropped as late). */
let flushedThrough = 0;

/** Folds the buckets of minute `m` into per-coin, per-market totals; `take` removes them (minute close). */
function aggregate(m: number, take: boolean): Map<string, CoinMin> {
  const out = new Map<string, CoinMin>();
  for (const [key, mm] of buckets) {
    if (take) for (const k of [...mm.keys()]) if (k < m) mm.delete(k);
    const src = mm.get(m);
    if (!src) continue;
    if (take) mm.delete(m);
    const b: ExMin = take ? src : { ...src };
    if (b.l === Infinity) b.l = b.c;
    const [ex, market, coin] = key.split("|") as [string, Market, string];
    let c = out.get(coin);
    if (!c) {
      c = { spot: null, fut: null };
      out.set(coin, c);
    }
    let agg = c[market];
    if (!agg) {
      agg = { ...newEx(), byEx: {}, priceEx: null };
      c[market] = agg;
    }
    agg.byEx[ex] = b;
    agg.n += b.n;
    agg.buy += b.buy;
    agg.sell += b.sell;
    agg.max = Math.max(agg.max, b.max);
    agg.bbN += b.bbN;
    agg.bbU += b.bbU;
    agg.bsN += b.bsN;
    agg.bsU += b.bsU;
  }
  // Prices of the market row: BingX when it traded (the bot trades there), otherwise the exchange with the largest
  // turnover. The detections use BingX futures prices only (detect.ts); this is just the row's reference.
  for (const c of out.values()) {
    for (const market of ["spot", "fut"] as const) {
      const agg = c[market];
      if (!agg) continue;
      let pick: string | null = agg.byEx.bingx ? "bingx" : null;
      if (!pick) {
        let best = -1;
        for (const [ex, b] of Object.entries(agg.byEx)) {
          const v = b.buy + b.sell;
          if (v > best) {
            best = v;
            pick = ex;
          }
        }
      }
      if (pick) {
        const b = agg.byEx[pick]!;
        agg.o = b.o;
        agg.h = b.h;
        agg.l = b.l;
        agg.c = b.c;
        agg.priceEx = pick;
      }
    }
  }
  return out;
}

/** Closes minute `m` (index = ms / 60000) for all keys and returns it per coin. Later trades for `m` are dropped. */
export function flushMinute(m: number): Map<string, CoinMin> {
  flushedThrough = Math.max(flushedThrough, m);
  return aggregate(m, true);
}

/** The still-open minute `m` so far (copies; nothing removed) — for the intra-minute «confirm» check. */
export function peekMinute(m: number): Map<string, CoinMin> {
  return aggregate(m, false);
}

/**
 * Adapters that were not fully connected at any moment since the start of minute `m` (their minute is incomplete:
 * such minutes are kept out of the norms).
 */
export function unhealthyAdapters(m: number): Set<string> {
  const out = new Set<string>();
  for (const [k, s] of status) {
    if (s.instruments === 0) continue;
    if (s.open < s.connections || (downAt.get(k) ?? 0) >= m * MIN) out.add(k);
  }
  return out;
}

// ───────────────────────────────────────────────────────────────── connections
function setStatus(a: Adapter, patch: Partial<AdapterStatus>): AdapterStatus {
  const k = adKey(a);
  const s =
    status.get(k) ??
    ({
      ex: a.ex,
      market: a.market,
      instruments: 0,
      connections: 0,
      open: 0,
      tradesLastMin: 0,
      framesLastMin: 0,
      reconnects: 0,
      lastError: null,
      lastErrorAt: null,
      discoveredAt: null,
    } satisfies AdapterStatus);
  Object.assign(s, patch);
  status.set(k, s);
  return s;
}
function fail(a: Adapter, err: unknown): void {
  const msg = err instanceof Error ? err.message : String(err);
  setStatus(a, { lastError: msg.slice(0, 300), lastErrorAt: Date.now() });
}

function openConn(a: Adapter, syms: string[]): { close: () => void } {
  const k = adKey(a);
  let ws: WebSocket | null = null;
  let stopped = false;
  let pingTimer: ReturnType<typeof setInterval> | null = null;
  let watchdog: ReturnType<typeof setInterval> | null = null;
  let lastFrame = Date.now();
  let backoff = 2_000;
  let isOpen = false;

  const cleanup = () => {
    if (pingTimer) clearInterval(pingTimer);
    if (watchdog) clearInterval(watchdog);
    pingTimer = null;
    watchdog = null;
    downAt.set(k, Date.now());
    if (isOpen) {
      isOpen = false;
      const s = status.get(k);
      if (s) s.open = Math.max(0, s.open - 1);
    }
  };
  const retry = () => {
    cleanup();
    if (stopped) return;
    const s = status.get(k);
    if (s) s.reconnects++;
    setTimeout(connect, backoff);
    backoff = Math.min(backoff * 2, 60_000);
  };
  const emit = (sym: string, t: Trade) => {
    const inst = instByAdapter.get(k)?.get(sym);
    if (!inst) return;
    tradeCount.set(k, (tradeCount.get(k) ?? 0) + 1);
    onTrade(inst, t);
  };
  async function connect(): Promise<void> {
    if (stopped) return;
    let url: string;
    try {
      url = await a.ws.url();
    } catch (err) {
      fail(a, err);
      retry();
      return;
    }
    try {
      ws = new WebSocket(url);
    } catch (err) {
      fail(a, err);
      retry();
      return;
    }
    ws.binaryType = "arraybuffer";
    const sock = ws;
    // Owner 2026-12-22: a parser per connection where the feed's ids are per connection (Bitfinex).
    const parse = a.ws.newParser ? a.ws.newParser() : a.ws.parse;
    sock.onopen = () => {
      isOpen = true;
      backoff = 2_000;
      lastFrame = Date.now();
      const s = status.get(k);
      if (s) s.open++;
      const msgs = a.ws.subscribe(syms);
      setTimeout(() => {
        msgs.forEach((m, i) =>
          setTimeout(() => {
            if (sock.readyState === WebSocket.OPEN) sock.send(m);
          }, i * 150),
        );
      }, a.ws.openDelayMs ?? 0);
      if (a.ws.ping) {
        const p = a.ws.ping;
        pingTimer = setInterval(() => {
          if (sock.readyState === WebSocket.OPEN) sock.send(p.msg());
        }, p.everyMs);
      }
      watchdog = setInterval(() => {
        if (Date.now() - lastFrame > WATCHDOG_MS) {
          fail(a, new Error("no frames for 2 min — reconnect"));
          try {
            sock.close();
          } catch {
            /* closed */
          }
        }
      }, 30_000);
    };
    sock.onmessage = (ev: MessageEvent) => {
      lastFrame = Date.now();
      frameCount.set(k, (frameCount.get(k) ?? 0) + 1);
      const d = typeof ev.data === "string" ? ev.data : Buffer.from(ev.data as ArrayBuffer);
      try {
        const reply = cpu(`ws:${k}`, () => parse(d, emit));
        if (reply && sock.readyState === WebSocket.OPEN) sock.send(reply);
      } catch (err) {
        fail(a, err);
      }
    };
    sock.onerror = () => {
      fail(a, new Error("websocket error"));
    };
    sock.onclose = (ev: CloseEvent) => {
      if (!stopped && ev.code !== 1000) fail(a, new Error(`closed ${ev.code} ${ev.reason ?? ""}`.trim()));
      retry();
    };
  }
  void connect();
  return {
    close: () => {
      stopped = true;
      cleanup();
      try {
        ws?.close();
      } catch {
        /* closed */
      }
    },
  };
}

async function discoverAdapter(a: Adapter, coins: Set<string>): Promise<void> {
  const k = adKey(a);
  let insts: Inst[];
  try {
    insts = await a.discover(coins);
  } catch (err) {
    fail(a, err);
    return;
  }
  const map = new Map(insts.map((i) => [i.sym, i]));
  downAt.set(k, Date.now());
  const old = instByAdapter.get(k);
  const same = old && old.size === map.size && [...map.keys()].every((s) => old.has(s));
  instByAdapter.set(k, map);
  setStatus(a, { instruments: map.size, discoveredAt: Date.now() });
  if (same && sockets.has(k)) return;
  for (const s of sockets.get(k) ?? []) s.close();
  const syms = [...map.keys()];
  const conns: { close: () => void }[] = [];
  for (let i = 0; i < syms.length; i += a.ws.perConn) conns.push(openConn(a, syms.slice(i, i + a.ws.perConn)));
  sockets.set(k, conns);
  setStatus(a, { connections: conns.length });
}

/** Starts (or re-discovers) all exchange feeds for the given coin set. */
export async function startFeeds(coins: Set<string>): Promise<void> {
  if (coins.size === 0) return;
  await refreshKrwRate();
  for (const a of ADAPTERS) {
    setStatus(a, {});
    await discoverAdapter(a, coins).catch((err) => fail(a, err));
  }
  if (!started) {
    started = true;
    setInterval(() => {
      for (const [k, s] of status) {
        s.tradesLastMin = tradeCount.get(k) ?? 0;
        s.framesLastMin = frameCount.get(k) ?? 0;
        tradeCount.set(k, 0);
        frameCount.set(k, 0);
      }
    }, MIN);
    setInterval(() => void refreshKrwRate(), 5 * MIN);
    logger.info({ adapters: getAdapterStatus().map((s) => `${s.ex}/${s.market}:${s.instruments}`) }, "stealth-live feeds started");
  }
}
