/**
 * Stealth live detections (owner 2026-12-20; reworked the same day after the owner's review).
 * Two detections — quiet coin and active coin — each with two layers:
 *
 *   pre      before the impulse, checked at every minute close. NO price-rise condition (a rise is only the later
 *            outcome) and no buy/sell direction condition: 15-minute window — turnover ≥ 5× the coin's normal,
 *            trades ≥ 3× normal (when the trade norm is known), price within ±1.5% and no high above +2%.
 *            Active coin additionally: OI +1% in 15 min. The direction is recorded; «поглощение» marks the case
 *            turnover up, price flat, aggressive sells ≥ 15% net (RESOLV 20.12 before its start).
 *   confirm  the impulse has started — checked every 5 seconds on the still-open minute (signal within seconds,
 *            not after the minute close): turnover of the minute so far ≥ 10× the normal minute, ≥ 3 large market
 *            buys, BingX futures price ≥ +2% over the previous minute's BingX close, the previous 30 minutes flat
 *            (high / low ≤ 3%). Active coin additionally: OI not falling over the last 15 known minutes (CoinGlass
 *            OI is per minute, so the current minute's OI is not known yet). Repeated at the minute close in case
 *            the intra-minute check missed it (restart); one signal per coin and layer per 6 h.
 *
 * Quiet coin = its last closed UTC day of all-exchange turnover (CoinGlass, spot + futures) is below the median of its
 * previous 20 days; active = not quiet; «unknown» = no daily data yet (the coin still gets signals, marked, with the
 * active coin's OI condition).
 *
 * Turnover = spot + futures of the direct exchanges (Binance / Bybit only through CoinGlass, not in these sums).
 * Normal minute = trimmed mean of the coin's minute turnover on the same exchanges: the largest 1% of minutes and the
 * minutes when an exchange feed of the coin was down are left out (the median was 0 for thin coins). Source: the
 * stored daily values (median of ≤ 20 days, once 3 days exist), else the last 24 h — seeded at the first start from
 * the exchanges' own 1-minute candles, so there is no multi-hour wait. Trades norm: mean of live minutes (≥ 2 h).
 * Prices for jumps, entries and outcomes: BingX futures only (the bot trades there), carried over minutes without a
 * BingX trade — mixing exchanges made false 2% jumps. Thresholds are starting values, fitted later on the data.
 * Spot and futures are recorded separately in every signal; there is no «futures only» filter.
 */
import type { CoinMin } from "./feeds.js";
import type { OiMcap } from "./store.js";

export const RING = 1440;
const F = { tot: 0, spot: 1, fut: 2, buy: 3, sell: 4, n: 5, bbN: 6, bbU: 7, c: 8, h: 9, l: 10, oi: 11, spotBuy: 12, futBuy: 13, flags: 14 } as const;
const NF = 15;
const FL_SEED = 1;
const FL_GAP = 2;
const FL_BINGX_PX = 4;
const FL_BINGX_TRADED = 8;

export const TH = {
  preTurnoverX: 5,
  preTradesX: 3,
  preMaxMovePct: 1.5,
  preMaxHighPct: 2,
  preActiveOi15Pct: 1,
  absorptionNetSell: 0.15,
  confTurnoverX: 10,
  confBigBuys: 3,
  confJumpPct: 2,
  confFlat30Pct: 3,
  confActiveOi15MinPct: 0,
  candTurnoverX: 3,
  candBigBuys15: 2,
  candOi15Pct: 3,
  normTrimTop: 0.01,
  normMinMinutes: 360,
  tradesNormMinMinutes: 120,
  dedupeMs: 6 * 3_600_000,
  candidateMs: 6 * 3_600_000,
} as const;

interface CoinState {
  data: Float32Array;
  minute: Float64Array;
  lastBingxClose: number;
  lastAnyClose: number;
}
const coins = new Map<string, CoinState>();
function state(coin: string): CoinState {
  let s = coins.get(coin);
  if (!s) {
    s = { data: new Float32Array(RING * NF), minute: new Float64Array(RING), lastBingxClose: 0, lastAnyClose: 0 };
    coins.set(coin, s);
  }
  return s;
}
const slot = (m: number) => ((m % RING) + RING) % RING;
function get(s: CoinState, m: number, f: number): number | null {
  const i = slot(m);
  if (s.minute[i] !== m) return null;
  return s.data[i * NF + f]!;
}
function flags(s: CoinState, m: number): number | null {
  const v = get(s, m, F.flags);
  return v == null ? null : v | 0;
}

export interface LiveMinute {
  spot: number;
  fut: number;
  buy: number;
  sell: number;
  n: number;
  bbN: number;
  bbU: number;
  spotBuy: number;
  futBuy: number;
  oi: number | null;
  /** BingX futures prices of the minute (null = no BingX trade). */
  bingx: { c: number; h: number; l: number } | null;
  /** Any-exchange close, used only for coins without BingX prices yet. */
  anyClose: number | null;
  gap: boolean;
}

/** A live minute into the ring (replaces a seeded one). */
export function pushMinute(coin: string, m: number, v: LiveMinute): void {
  const s = state(coin);
  const i = slot(m);
  s.minute[i] = m;
  const o = i * NF;
  let fl = v.gap ? FL_GAP : 0;
  let c: number;
  let h: number;
  let l: number;
  if (v.bingx && v.bingx.c > 0) {
    c = v.bingx.c;
    h = v.bingx.h || c;
    l = v.bingx.l || c;
    fl |= FL_BINGX_PX | FL_BINGX_TRADED;
    s.lastBingxClose = c;
  } else if (s.lastBingxClose > 0) {
    c = h = l = s.lastBingxClose;
    fl |= FL_BINGX_PX;
  } else {
    c = h = l = v.anyClose && v.anyClose > 0 ? v.anyClose : s.lastAnyClose;
  }
  if (v.anyClose && v.anyClose > 0) s.lastAnyClose = v.anyClose;
  const d = s.data;
  d[o + F.tot] = v.spot + v.fut;
  d[o + F.spot] = v.spot;
  d[o + F.fut] = v.fut;
  d[o + F.buy] = v.buy;
  d[o + F.sell] = v.sell;
  d[o + F.n] = v.n;
  d[o + F.bbN] = v.bbN;
  d[o + F.bbU] = v.bbU;
  d[o + F.c] = c;
  d[o + F.h] = h;
  d[o + F.l] = l;
  d[o + F.oi] = v.oi ?? NaN;
  d[o + F.spotBuy] = v.spotBuy;
  d[o + F.futBuy] = v.futBuy;
  d[o + F.flags] = fl;
}

/** Sets the CoinGlass OI of a minute already in the ring (OI arrives after the minute is pushed). */
export function setOi(coin: string, m: number, oi: number | null): void {
  const s = coins.get(coin);
  if (!s || oi == null) return;
  const i = slot(m);
  if (s.minute[i] === m) s.data[i * NF + F.oi] = oi;
}

/** Seeds turnover from 1-minute candles (adds per source; never over a live minute). */
export function seedMinute(coin: string, m: number, market: "spot" | "fut", usd: number, bingxClose: number | null): void {
  const s = state(coin);
  const i = slot(m);
  const o = i * NF;
  if (s.minute[i] !== m) {
    s.minute[i] = m;
    s.data.fill(0, o, o + NF);
    s.data[o + F.oi] = NaN;
    s.data[o + F.flags] = FL_SEED;
  } else if (((s.data[o + F.flags]! | 0) & FL_SEED) === 0) return;
  s.data[o + F.tot] += usd;
  s.data[o + (market === "spot" ? F.spot : F.fut)] += usd;
  if (bingxClose && bingxClose > 0) {
    s.data[o + F.c] = bingxClose;
    s.data[o + F.h] = bingxClose;
    s.data[o + F.l] = bingxClose;
    s.data[o + F.flags] = (s.data[o + F.flags]! | 0) | FL_BINGX_PX;
  }
}

/** Fills seeded minutes without a BingX close with the previous one, and sets the last BingX close. */
export function finishSeed(coin: string, nowMinute: number): void {
  const s = coins.get(coin);
  if (!s) return;
  let last = 0;
  for (let m = nowMinute - RING + 1; m <= nowMinute; m++) {
    const i = slot(m);
    if (s.minute[i] !== m) continue;
    const o = i * NF;
    const fl = s.data[o + F.flags]! | 0;
    if (fl & FL_BINGX_PX) last = s.data[o + F.c]!;
    else if (fl & FL_SEED && last > 0) {
      s.data[o + F.c] = s.data[o + F.h] = s.data[o + F.l] = last;
      s.data[o + F.flags] = fl | FL_BINGX_PX;
    }
  }
  if (last > 0 && !(s.lastBingxClose > 0)) s.lastBingxClose = last;
}

export function ringMinutes(coin: string, nowMinute: number): number {
  const s = coins.get(coin);
  if (!s) return 0;
  let n = 0;
  for (let m = nowMinute - RING + 1; m <= nowMinute; m++) if (s.minute[slot(m)] === m) n++;
  return n;
}

export function toLive(c: CoinMin | undefined, oi: number | null, gap: boolean): LiveMinute {
  const sp = c?.spot;
  const fu = c?.fut;
  const bx = fu?.byEx.bingx;
  const any = fu && fu.c > 0 ? fu.c : sp && sp.c > 0 ? sp.c : null;
  return {
    spot: sp ? sp.buy + sp.sell : 0,
    fut: fu ? fu.buy + fu.sell : 0,
    buy: (sp?.buy ?? 0) + (fu?.buy ?? 0),
    sell: (sp?.sell ?? 0) + (fu?.sell ?? 0),
    n: (sp?.n ?? 0) + (fu?.n ?? 0),
    bbN: (sp?.bbN ?? 0) + (fu?.bbN ?? 0),
    bbU: (sp?.bbU ?? 0) + (fu?.bbU ?? 0),
    spotBuy: sp?.buy ?? 0,
    futBuy: fu?.buy ?? 0,
    oi,
    bingx: bx ? { c: bx.c, h: bx.h, l: bx.l } : null,
    anyClose: any,
    gap,
  };
}

/**
 * Norm from the ring: trimmed mean of minute turnover (top 1% and gap minutes out; seeded minutes count), mean trades
 * of live minutes. Null below TH.normMinMinutes usable minutes.
 */
export function ringNorms(
  coin: string,
  m: number,
): { minuteUsd: number; trades: number | null; minutes: number; liveMinutes: number; sum: number; spotSum: number; futSum: number; tradesSum: number } | null {
  const s = coins.get(coin);
  if (!s) return null;
  const tot: number[] = [];
  let liveN = 0;
  let liveTrades = 0;
  let sum = 0;
  let spotSum = 0;
  let futSum = 0;
  for (let k = m - RING + 1; k <= m; k++) {
    const fl = flags(s, k);
    if (fl == null || fl & FL_GAP) continue;
    const v = get(s, k, F.tot)!;
    tot.push(v);
    sum += v;
    spotSum += get(s, k, F.spot) ?? 0;
    futSum += get(s, k, F.fut) ?? 0;
    if (!(fl & FL_SEED)) {
      liveN++;
      liveTrades += get(s, k, F.n) ?? 0;
    }
  }
  if (tot.length < TH.normMinMinutes) return null;
  tot.sort((a, b) => a - b);
  const keep = tot.slice(0, Math.max(1, Math.floor(tot.length * (1 - TH.normTrimTop))));
  const mean = keep.reduce((a, b) => a + b, 0) / keep.length;
  return {
    minuteUsd: mean,
    trades: liveN >= TH.tradesNormMinMinutes ? liveTrades / liveN : null,
    minutes: tot.length,
    liveMinutes: liveN,
    sum,
    spotSum,
    futSum,
    tradesSum: liveTrades,
  };
}

export interface Norms {
  minuteUsd: number;
  trades: number | null;
  source: "daily" | "ring";
  days: number;
}
export interface QuietInfo {
  quiet: boolean | null;
  yesterdayUsd: number | null;
  median20Usd: number | null;
  days: number;
}
export type Branch = "quiet" | "active" | "unknown";
export interface SignalDraft {
  coin: string;
  layer: "pre" | "confirm";
  branch: Branch;
  minuteMs: number;
  entryPrice: number;
  metrics: Record<string, unknown>;
}

const lastSignal = new Map<string, number>();
const candidates = new Map<string, { since: number; until: number; score: number; reason: string }>();
export function markSignalSeen(coin: string, layer: string, ms: number): void {
  const k = `${coin}|${layer}`;
  if ((lastSignal.get(k) ?? 0) < ms) lastSignal.set(k, ms);
}
function addCandidate(coin: string, ms: number, score: number, reason: string): void {
  const c = candidates.get(coin);
  candidates.set(coin, { since: c && c.until > ms ? c.since : ms, until: ms + TH.candidateMs, score: Math.max(score, c && c.until > ms ? c.score : 0), reason });
}

function sumRange(s: CoinState, from: number, to: number, f: number): number {
  let t = 0;
  for (let k = from; k <= to; k++) t += get(s, k, f) ?? 0;
  return t;
}
function extreme(s: CoinState, from: number, to: number, f: number, max: boolean): number | null {
  let r: number | null = null;
  for (let k = from; k <= to; k++) {
    const v = get(s, k, f);
    if (v != null && v > 0 && (r == null || (max ? v > r : v < r))) r = v;
  }
  return r;
}
const pct = (a: number | null | undefined, b: number | null | undefined) => (a != null && b != null && b > 0 && a > 0 ? (a / b - 1) * 100 : null);
const r2 = (v: number | null) => (v == null || !Number.isFinite(v) ? null : Math.round(v * 100) / 100);
const r4 = (v: number | null) => (v == null || !Number.isFinite(v) ? null : Math.round(v * 10000) / 10000);
const capPct = (usd: number | null, mcap: number | null) => (usd != null && mcap && mcap > 0 ? r4((usd / mcap) * 100) : null);
const oiAt = (s: CoinState, m: number) => {
  const v = get(s, m, F.oi);
  return v != null && Number.isFinite(v) && v > 0 ? v : null;
};
function branchOf(q: QuietInfo | undefined): Branch {
  return q?.quiet === true ? "quiet" : q?.quiet === false ? "active" : "unknown";
}

function byExchange(c: CoinMin | undefined, mcap: number | null): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const market of ["spot", "fut"] as const) {
    const a = c?.[market];
    if (!a) continue;
    for (const [e, b] of Object.entries(a.byEx)) {
      out[`${e}/${market}`] = {
        usd: Math.round(b.buy + b.sell),
        pctCap: capPct(b.buy + b.sell, mcap),
        buyShare: b.buy + b.sell > 0 ? r2((b.buy / (b.buy + b.sell)) * 100) : null,
        bigBuys: b.bbN,
        bigBuyPctCap: capPct(b.bbU, mcap),
      };
    }
  }
  return out;
}

function window15(s: CoinState, m: number, nm: Norms, mcap: number | null) {
  const t15 = sumRange(s, m - 14, m, F.tot);
  const n15 = sumRange(s, m - 14, m, F.n);
  const buy15 = sumRange(s, m - 14, m, F.buy);
  const sell15 = sumRange(s, m - 14, m, F.sell);
  const spot15 = sumRange(s, m - 14, m, F.spot);
  const fut15 = sumRange(s, m - 14, m, F.fut);
  const spotBuy15 = sumRange(s, m - 14, m, F.spotBuy);
  const futBuy15 = sumRange(s, m - 14, m, F.futBuy);
  const c0 = get(s, m - 15, F.c);
  const cNow = get(s, m, F.c);
  const hi15 = extreme(s, m - 14, m, F.h, true);
  const oiNow = oiAt(s, m);
  const oi15 = oiAt(s, m - 15);
  const net = buy15 + sell15 > 0 ? (buy15 - sell15) / (buy15 + sell15) : 0;
  return {
    t15,
    x15: t15 / (nm.minuteUsd * 15),
    tradesX: nm.trades && nm.trades > 0 ? n15 / (nm.trades * 15) : null,
    net,
    move: pct(cNow, c0),
    high: pct(hi15, c0),
    bb15: sumRange(s, m - 14, m, F.bbN),
    oi15Pct: pct(oiNow, oi15),
    oiNow,
    metrics: {
      turnoverX: r2(t15 / (nm.minuteUsd * 15)),
      turnoverPctCap: capPct(t15, mcap),
      tradesX: r2(nm.trades && nm.trades > 0 ? n15 / (nm.trades * 15) : null),
      netBuyPct: r2(net * 100),
      movePct: r2(pct(cNow, c0)),
      highPct: r2(pct(hi15, c0)),
      bigBuys: sumRange(s, m - 14, m, F.bbN),
      spotPctCap: capPct(spot15, mcap),
      futPctCap: capPct(fut15, mcap),
      spotShare: t15 > 0 ? r2((spot15 / t15) * 100) : null,
      spotBuyShare: spot15 > 0 ? r2((spotBuy15 / spot15) * 100) : null,
      futBuyShare: fut15 > 0 ? r2((futBuy15 / fut15) * 100) : null,
    },
  };
}

function common(coin: string, branch: Branch, q: QuietInfo | undefined, nm: Norms, mcap: number | null, oiNow: number | null, oi15Pct: number | null) {
  return {
    branch,
    quiet: q ?? null,
    norms: { minuteUsd: Math.round(nm.minuteUsd), minutePctCap: capPct(nm.minuteUsd, mcap), trades: r2(nm.trades), source: nm.source, days: nm.days },
    mcapUsd: mcap,
    oiUsd: oiNow,
    oi15Pct: r2(oi15Pct),
    priceSource: "BingX futures",
    thresholds: TH,
    coin,
  };
}

function fire(out: SignalDraft[], d: SignalDraft): void {
  const k = `${d.coin}|${d.layer}`;
  if (d.minuteMs - (lastSignal.get(k) ?? -Infinity) < TH.dedupeMs) return;
  lastSignal.set(k, d.minuteMs);
  addCandidate(d.coin, d.minuteMs, 100, d.layer === "pre" ? "сигнал «до импульса»" : "сигнал «подтверждение»");
  out.push(d);
}

/**
 * «confirm» on minute `m` given that minute's (partial or closed) data. prevMinute = m − 1 must already be in the ring.
 */
function confirmCheck(
  out: SignalDraft[],
  coin: string,
  s: CoinState,
  m: number,
  cur: CoinMin | undefined,
  nm: Norms,
  q: QuietInfo | undefined,
  mcap: number | null,
  secondsIntoMinute: number | null,
): void {
  const lv = toLive(cur, null, false);
  const tot1 = lv.spot + lv.fut;
  if (!(tot1 > 0) || !lv.bingx) return;
  const prevFl = flags(s, m - 1);
  const prevC = prevFl != null && prevFl & FL_BINGX_PX ? get(s, m - 1, F.c) : null;
  const jump = pct(lv.bingx.c, prevC);
  const x1 = tot1 / nm.minuteUsd;
  const hi30 = extreme(s, m - 30, m - 1, F.h, true);
  const lo30 = extreme(s, m - 30, m - 1, F.l, false);
  const flat30 = pct(hi30, lo30);
  // CoinGlass OI of the previous minute may still be on its way in the first seconds: then the one before.
  const back = oiAt(s, m - 1) != null ? 1 : 2;
  const oiLast = oiAt(s, m - back);
  const oi16 = oiAt(s, m - back - 15);
  const oi15Pct = pct(oiLast, oi16);
  const branch = branchOf(q);
  const checks = {
    turnover: x1 >= TH.confTurnoverX,
    bigBuys: lv.bbN >= TH.confBigBuys,
    jump: jump != null && jump >= TH.confJumpPct,
    flat30: flat30 != null && flat30 <= TH.confFlat30Pct,
    oi: branch === "quiet" || (oi15Pct != null && oi15Pct >= TH.confActiveOi15MinPct),
  };
  if (!Object.values(checks).every(Boolean)) return;
  fire(out, {
    coin,
    layer: "confirm",
    branch,
    minuteMs: m * 60_000,
    entryPrice: lv.bingx.c,
    metrics: {
      ...common(coin, branch, q, nm, mcap, oiLast, oi15Pct),
      layer: "confirm",
      checks,
      secondsIntoMinute,
      minute: {
        turnoverX: r2(x1),
        turnoverPctCap: capPct(tot1, mcap),
        jumpPct: r2(jump),
        flat30Pct: r2(flat30),
        bigBuys: lv.bbN,
        bigBuyPctCap: capPct(lv.bbU, mcap),
        spotPctCap: capPct(lv.spot, mcap),
        futPctCap: capPct(lv.fut, mcap),
        spotShare: r2((lv.spot / tot1) * 100),
        spotBuyShare: lv.spot > 0 ? r2((lv.spotBuy / lv.spot) * 100) : null,
        futBuyShare: lv.fut > 0 ? r2((lv.futBuy / lv.fut) * 100) : null,
        netBuyPct: lv.buy + lv.sell > 0 ? r2(((lv.buy - lv.sell) / (lv.buy + lv.sell)) * 100) : null,
      },
      window15: window15(s, m - 1, nm, mcap).metrics,
      byEx: byExchange(cur, mcap),
    },
  });
}

/** Every 5 s: «confirm» on the still-open minute `m`. */
export function detectIntra(m: number, peek: Map<string, CoinMin>, norms: Map<string, Norms>, quiet: Map<string, QuietInfo>, mcaps: Map<string, number | null>, secondsIntoMinute: number): SignalDraft[] {
  const out: SignalDraft[] = [];
  for (const [coin, cur] of peek) {
    const s = coins.get(coin);
    const nm = norms.get(coin);
    if (!s || !nm || !(nm.minuteUsd > 0)) continue;
    confirmCheck(out, coin, s, m, cur, nm, quiet.get(coin), mcaps.get(coin) ?? null, secondsIntoMinute);
  }
  return out;
}

/** At the close of minute `m` (already pushed into the ring): «pre», candidates, and «confirm» as a fallback. */
export function detectClose(m: number, data: Map<string, CoinMin>, norms: Map<string, Norms>, quiet: Map<string, QuietInfo>, mcaps: Map<string, number | null>): SignalDraft[] {
  const out: SignalDraft[] = [];
  const ms = m * 60_000;
  for (const [coin, s] of coins) {
    const nm = norms.get(coin);
    if (!nm || !(nm.minuteUsd > 0)) continue;
    if (get(s, m, F.tot) == null) continue;
    const mcap = mcaps.get(coin) ?? null;
    const q = quiet.get(coin);
    const w = window15(s, m, nm, mcap);

    const candReason =
      w.x15 >= TH.candTurnoverX
        ? `оборот 15м ×${w.x15.toFixed(1)}`
        : w.bb15 >= TH.candBigBuys15
          ? `крупных покупок за 15м: ${w.bb15}`
          : w.oi15Pct != null && Math.abs(w.oi15Pct) >= TH.candOi15Pct
            ? `OI за 15м ${w.oi15Pct.toFixed(1)}%`
            : null;
    if (candReason) addCandidate(coin, ms, w.x15 + w.bb15 + Math.abs(w.oi15Pct ?? 0), candReason);

    const branch = branchOf(q);
    const absorption = w.x15 >= TH.preTurnoverX && w.net <= -TH.absorptionNetSell && w.move != null && Math.abs(w.move) <= TH.preMaxMovePct;
    const preChecks = {
      turnover: w.x15 >= TH.preTurnoverX,
      trades: w.tradesX == null || w.tradesX >= TH.preTradesX,
      priceFlat: w.move != null && Math.abs(w.move) <= TH.preMaxMovePct && (w.high == null || w.high <= TH.preMaxHighPct),
      oi: branch === "quiet" || (w.oi15Pct != null && w.oi15Pct >= TH.preActiveOi15Pct),
    };
    if (Object.values(preChecks).every(Boolean)) {
      const entry = get(s, m, F.c);
      if (entry && entry > 0)
        fire(out, {
          coin,
          layer: "pre",
          branch,
          minuteMs: ms,
          entryPrice: entry,
          metrics: {
            ...common(coin, branch, q, nm, mcap, w.oiNow, w.oi15Pct),
            layer: "pre",
            checks: preChecks,
            tradesNormKnown: w.tradesX != null,
            direction: w.net >= TH.absorptionNetSell ? "покупки" : absorption ? "поглощение (продажи при стоящей цене)" : "без перекоса",
            window15: w.metrics,
            byEx: byExchange(data.get(coin), mcap),
          },
        });
    }
    confirmCheck(out, coin, s, m, data.get(coin), nm, q, mcap, null);
  }
  for (const [c, v] of candidates) if (v.until < ms) candidates.delete(c);
  return out;
}

export function getCandidates(): { coin: string; since: number; until: number; score: number; reason: string }[] {
  return [...candidates.entries()].map(([coin, v]) => ({ coin, ...v })).sort((a, b) => b.score - a.score);
}

/** BingX futures high / low / close of a closed minute (outcomes); null when the coin has no BingX price. */
export function minuteHLC(coin: string, m: number): { h: number; l: number; c: number } | null {
  const s = coins.get(coin);
  if (!s) return null;
  const fl = flags(s, m);
  if (fl == null || !(fl & FL_BINGX_PX)) return null;
  const c = get(s, m, F.c)!;
  return c > 0 ? { h: get(s, m, F.h) ?? c, l: get(s, m, F.l) ?? c, c } : null;
}

export function knownCoins(): number {
  return coins.size;
}
