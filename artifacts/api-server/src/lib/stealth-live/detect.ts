/**
 * Stealth live detections (owner 2026-12-20). Two detections — quiet coin and active coin — each with two layers:
 *
 *   pre      before the impulse: NO price-rise condition (a rise is only the later outcome). 15-minute window:
 *            turnover ≥ 5× the coin's normal, trades ≥ 3× normal, aggressive buys ≥ +15% of turnover net,
 *            price still within ±1.5% (and no high above +2%). Active coin additionally: OI +1% in 15 min.
 *   confirm  the impulse has started (first minute): minute turnover ≥ 10× the normal minute, ≥ 3 large market buys
 *            (each ≥ the coin's 99.5th-percentile trade on that exchange and market), price +2% in the minute,
 *            the previous 30 minutes flat (high / low ≤ 3%). Active coin additionally: OI up in that minute.
 *
 * Quiet coin = its last closed UTC day of all-exchange turnover (CoinGlass, spot + futures) is below the median of its
 * previous 20 days. Active coin = not quiet.
 * Turnover here = spot + futures of the direct exchanges (Binance / Bybit only through CoinGlass, not in these sums);
 * the normal minute is the coin's own median minute on the same exchanges (median of the daily medians, ≤ 20 days;
 * before the first stored day, the last 24 h). Thresholds are starting values — to be fitted on the collected data.
 * Spot and futures are recorded separately in every signal; there is no «futures only» filter.
 */
import type { CoinMin } from "./feeds.js";
import type { OiMcap } from "./store.js";

export const RING = 1440;
const F = {
  tot: 0,
  spot: 1,
  fut: 2,
  buy: 3,
  sell: 4,
  n: 5,
  bbN: 6,
  bbU: 7,
  c: 8,
  h: 9,
  l: 10,
  oi: 11,
  spotBuy: 12,
  futBuy: 13,
} as const;
const NF = 14;

export const TH = {
  preTurnoverX: 5,
  preTradesX: 3,
  preNetBuy: 0.15,
  preMaxMovePct: 1.5,
  preMaxHighPct: 2,
  preActiveOi15Pct: 1,
  confTurnoverX: 10,
  confBigBuys: 3,
  confJumpPct: 2,
  confFlat30Pct: 3,
  candTurnoverX: 3,
  candBigBuys15: 2,
  candOi15Pct: 3,
  dedupeMs: 6 * 3_600_000,
  candidateMs: 6 * 3_600_000,
} as const;

interface CoinState {
  data: Float32Array; // RING × NF
  /** Minute index (ms / 60000) of each slot; 0 = empty. */
  minute: Float64Array;
  lastClose: number;
  lastBingxClose: number;
}
const coins = new Map<string, CoinState>();

function state(coin: string): CoinState {
  let s = coins.get(coin);
  if (!s) {
    s = { data: new Float32Array(RING * NF), minute: new Float64Array(RING), lastClose: 0, lastBingxClose: 0 };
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

/** Puts one minute of a coin into the ring (also used to warm the ring from the table after a restart). */
export function pushMinute(
  coin: string,
  m: number,
  v: { spot: number; fut: number; buy: number; sell: number; n: number; bbN: number; bbU: number; c: number; h: number; l: number; oi: number | null; spotBuy: number; futBuy: number; bingxClose: number | null },
): void {
  const s = state(coin);
  const i = slot(m);
  s.minute[i] = m;
  const o = i * NF;
  const close = v.c > 0 ? v.c : s.lastClose;
  s.data[o + F.tot] = v.spot + v.fut;
  s.data[o + F.spot] = v.spot;
  s.data[o + F.fut] = v.fut;
  s.data[o + F.buy] = v.buy;
  s.data[o + F.sell] = v.sell;
  s.data[o + F.n] = v.n;
  s.data[o + F.bbN] = v.bbN;
  s.data[o + F.bbU] = v.bbU;
  s.data[o + F.c] = close;
  s.data[o + F.h] = v.h > 0 ? v.h : close;
  s.data[o + F.l] = v.l > 0 ? v.l : close;
  s.data[o + F.oi] = v.oi ?? NaN;
  s.data[o + F.spotBuy] = v.spotBuy;
  s.data[o + F.futBuy] = v.futBuy;
  if (close > 0) s.lastClose = close;
  if (v.bingxClose && v.bingxClose > 0) s.lastBingxClose = v.bingxClose;
}

export function ingestMinute(m: number, data: Map<string, CoinMin>, oi: Map<string, OiMcap>, all: Iterable<string>): void {
  for (const coin of all) {
    const c = data.get(coin);
    const sp = c?.spot;
    const fu = c?.fut;
    // Price: futures (BingX first, see feeds.ts) else spot.
    const px = fu && fu.c > 0 ? fu : sp && sp.c > 0 ? sp : null;
    pushMinute(coin, m, {
      spot: sp ? sp.buy + sp.sell : 0,
      fut: fu ? fu.buy + fu.sell : 0,
      buy: (sp?.buy ?? 0) + (fu?.buy ?? 0),
      sell: (sp?.sell ?? 0) + (fu?.sell ?? 0),
      n: (sp?.n ?? 0) + (fu?.n ?? 0),
      bbN: (sp?.bbN ?? 0) + (fu?.bbN ?? 0),
      bbU: (sp?.bbU ?? 0) + (fu?.bbU ?? 0),
      c: px?.c ?? 0,
      h: px?.h ?? 0,
      l: px?.l ?? 0,
      oi: oi.get(coin)?.oiUsd ?? null,
      spotBuy: sp?.buy ?? 0,
      futBuy: fu?.buy ?? 0,
      bingxClose: fu?.byEx.bingx?.c ?? null,
    });
  }
}

function median(a: number[]): number | null {
  if (a.length === 0) return null;
  const s = [...a].sort((x, y) => x - y);
  const k = Math.floor(s.length / 2);
  return s.length % 2 ? s[k]! : (s[k - 1]! + s[k]!) / 2;
}

/** Median minute turnover and trades of the last 24 h in the ring (minutes with data only); null below 6 h of data. */
export function ringNorms(coin: string, m: number): { minuteUsd: number; trades: number; minutes: number; sum: number; spotSum: number; futSum: number; tradesSum: number } | null {
  const s = coins.get(coin);
  if (!s) return null;
  const tot: number[] = [];
  const nn: number[] = [];
  let sum = 0;
  let spotSum = 0;
  let futSum = 0;
  let tradesSum = 0;
  for (let k = m - RING + 1; k <= m; k++) {
    const v = get(s, k, F.tot);
    if (v == null) continue;
    tot.push(v);
    nn.push(get(s, k, F.n) ?? 0);
    sum += v;
    spotSum += get(s, k, F.spot) ?? 0;
    futSum += get(s, k, F.fut) ?? 0;
    tradesSum += get(s, k, F.n) ?? 0;
  }
  if (tot.length < 360) return null;
  return { minuteUsd: median(tot) ?? 0, trades: median(nn) ?? 0, minutes: tot.length, sum, spotSum, futSum, tradesSum };
}

export interface Norms {
  /** Normal minute turnover (direct exchanges, spot + futures), USD. */
  minuteUsd: number;
  trades: number;
  source: "daily" | "ring";
  days: number;
}
export interface QuietInfo {
  quiet: boolean | null;
  yesterdayUsd: number | null;
  median20Usd: number | null;
  days: number;
}

export interface SignalDraft {
  coin: string;
  layer: "pre" | "confirm";
  branch: "quiet" | "active";
  minuteMs: number;
  entryPrice: number;
  metrics: Record<string, unknown>;
}

const lastSignal = new Map<string, number>(); // `${coin}|${layer}` → ms
const candidates = new Map<string, { since: number; until: number; score: number; reason: string }>();

export function markSignalSeen(coin: string, layer: string, ms: number): void {
  const k = `${coin}|${layer}`;
  if ((lastSignal.get(k) ?? 0) < ms) lastSignal.set(k, ms);
}

function sumRange(s: CoinState, from: number, to: number, f: number): number {
  let t = 0;
  for (let k = from; k <= to; k++) t += get(s, k, f) ?? 0;
  return t;
}
function maxRange(s: CoinState, from: number, to: number, f: number): number | null {
  let r: number | null = null;
  for (let k = from; k <= to; k++) {
    const v = get(s, k, f);
    if (v != null && v > 0 && (r == null || v > r)) r = v;
  }
  return r;
}
function minRange(s: CoinState, from: number, to: number, f: number): number | null {
  let r: number | null = null;
  for (let k = from; k <= to; k++) {
    const v = get(s, k, f);
    if (v != null && v > 0 && (r == null || v < r)) r = v;
  }
  return r;
}
const pct = (a: number | null, b: number | null) => (a != null && b != null && b > 0 ? (a / b - 1) * 100 : null);
const r2 = (v: number | null) => (v == null || !Number.isFinite(v) ? null : Math.round(v * 100) / 100);
const r4 = (v: number | null) => (v == null || !Number.isFinite(v) ? null : Math.round(v * 10000) / 10000);
const capPct = (usd: number | null, mcap: number | null) => (usd != null && mcap && mcap > 0 ? r4((usd / mcap) * 100) : null);

/**
 * Runs both layers for every coin at minute m. Returns the new signals and refreshes the candidate list.
 */
export function detect(
  m: number,
  data: Map<string, CoinMin>,
  oi: Map<string, OiMcap>,
  norms: Map<string, Norms>,
  quiet: Map<string, QuietInfo>,
): SignalDraft[] {
  const out: SignalDraft[] = [];
  const ms = m * 60_000;
  for (const [coin, s] of coins) {
    const nm = norms.get(coin);
    if (!nm || !(nm.minuteUsd > 0)) continue;
    const tot1 = get(s, m, F.tot);
    if (tot1 == null) continue;
    const mcap = oi.get(coin)?.mcapUsd ?? null;
    const q = quiet.get(coin) ?? { quiet: null, yesterdayUsd: null, median20Usd: null, days: 0 };

    // 15-minute window (m-14 … m).
    const t15 = sumRange(s, m - 14, m, F.tot);
    const n15 = sumRange(s, m - 14, m, F.n);
    const buy15 = sumRange(s, m - 14, m, F.buy);
    const sell15 = sumRange(s, m - 14, m, F.sell);
    const bb15 = sumRange(s, m - 14, m, F.bbN);
    const c0 = get(s, m - 15, F.c);
    const cNow = get(s, m, F.c);
    const hi15 = maxRange(s, m - 14, m, F.h);
    const x15 = t15 / (nm.minuteUsd * 15);
    const tradesX15 = nm.trades > 0 ? n15 / (nm.trades * 15) : null;
    const net15 = buy15 + sell15 > 0 ? (buy15 - sell15) / (buy15 + sell15) : 0;
    const move15 = pct(cNow, c0);
    const high15 = pct(hi15, c0);
    const oiNow = get(s, m, F.oi);
    const oi15 = get(s, m - 15, F.oi);
    const oiPrev = get(s, m - 1, F.oi);
    const oi15Pct = oiNow != null && oi15 != null && Number.isFinite(oiNow) && Number.isFinite(oi15) ? pct(oiNow, oi15) : null;
    const oi1Pct = oiNow != null && oiPrev != null && Number.isFinite(oiNow) && Number.isFinite(oiPrev) ? pct(oiNow, oiPrev) : null;

    // Minute values.
    const x1 = tot1 / nm.minuteUsd;
    const bbN1 = get(s, m, F.bbN) ?? 0;
    const bbU1 = get(s, m, F.bbU) ?? 0;
    const cPrev = get(s, m - 1, F.c);
    const jump = pct(cNow, cPrev);
    const hi30 = maxRange(s, m - 30, m - 1, F.h);
    const lo30 = minRange(s, m - 30, m - 1, F.l);
    const flat30 = hi30 != null && lo30 != null ? pct(hi30, lo30) : null;

    // Candidates (book + CoinGlass minute monitoring for 6 h).
    const candReason =
      x15 >= TH.candTurnoverX ? `оборот 15м ×${x15.toFixed(1)}` : bb15 >= TH.candBigBuys15 ? `крупных покупок 15м: ${bb15}` : oi15Pct != null && Math.abs(oi15Pct) >= TH.candOi15Pct ? `OI 15м ${oi15Pct.toFixed(1)}%` : null;
    if (candReason) {
      const c = candidates.get(coin);
      const score = x15 + bb15 + Math.abs(oi15Pct ?? 0);
      candidates.set(coin, { since: c?.since ?? ms, until: ms + TH.candidateMs, score: Math.max(score, c && c.until > ms ? c.score : 0), reason: candReason });
    }

    const branch: "quiet" | "active" | null = q.quiet === true ? "quiet" : q.quiet === false ? "active" : null;
    if (!branch) continue;

    const spot1 = get(s, m, F.spot) ?? 0;
    const fut1 = get(s, m, F.fut) ?? 0;
    const spotBuy1 = get(s, m, F.spotBuy) ?? 0;
    const futBuy1 = get(s, m, F.futBuy) ?? 0;
    const spot15 = sumRange(s, m - 14, m, F.spot);
    const fut15 = sumRange(s, m - 14, m, F.fut);
    const spotBuy15 = sumRange(s, m - 14, m, F.spotBuy);
    const futBuy15 = sumRange(s, m - 14, m, F.futBuy);
    const ex = data.get(coin);
    const byEx: Record<string, unknown> = {};
    for (const market of ["spot", "fut"] as const) {
      const a = ex?.[market];
      if (!a) continue;
      for (const [e, b] of Object.entries(a.byEx)) {
        byEx[`${e}/${market}`] = {
          usd: Math.round(b.buy + b.sell),
          pctCap: capPct(b.buy + b.sell, mcap),
          buyShare: b.buy + b.sell > 0 ? r2((b.buy / (b.buy + b.sell)) * 100) : null,
          bigBuys: b.bbN,
          bigBuyPctCap: capPct(b.bbU, mcap),
        };
      }
    }
    const entry = s.lastBingxClose > 0 && ex?.fut?.byEx.bingx ? s.lastBingxClose : (cNow ?? s.lastClose);
    if (!(entry > 0)) continue;
    const common = {
      branch,
      quiet: q,
      norms: { minuteUsd: Math.round(nm.minuteUsd), minutePctCap: capPct(nm.minuteUsd, mcap), trades: r2(nm.trades), source: nm.source, days: nm.days },
      mcapUsd: mcap,
      oiUsd: oiNow != null && Number.isFinite(oiNow) ? oiNow : null,
      oi1Pct: r2(oi1Pct),
      oi15Pct: r2(oi15Pct),
      window15: {
        turnoverX: r2(x15),
        turnoverPctCap: capPct(t15, mcap),
        tradesX: r2(tradesX15),
        netBuyPct: r2(net15 * 100),
        movePct: r2(move15),
        highPct: r2(high15),
        bigBuys: bb15,
        spotPctCap: capPct(spot15, mcap),
        futPctCap: capPct(fut15, mcap),
        spotShare: t15 > 0 ? r2((spot15 / t15) * 100) : null,
        spotBuyShare: spot15 > 0 ? r2((spotBuy15 / spot15) * 100) : null,
        futBuyShare: fut15 > 0 ? r2((futBuy15 / fut15) * 100) : null,
      },
      minute: {
        turnoverX: r2(x1),
        turnoverPctCap: capPct(tot1, mcap),
        jumpPct: r2(jump),
        flat30Pct: r2(flat30),
        bigBuys: bbN1,
        bigBuyPctCap: capPct(bbU1, mcap),
        spotPctCap: capPct(spot1, mcap),
        futPctCap: capPct(fut1, mcap),
        spotShare: tot1 > 0 ? r2((spot1 / tot1) * 100) : null,
        spotBuyShare: spot1 > 0 ? r2((spotBuy1 / spot1) * 100) : null,
        futBuyShare: fut1 > 0 ? r2((futBuy1 / fut1) * 100) : null,
      },
      byEx,
      thresholds: TH,
    };

    const fire = (layer: "pre" | "confirm", checks: Record<string, boolean>) => {
      const k = `${coin}|${layer}`;
      if (ms - (lastSignal.get(k) ?? 0) < TH.dedupeMs) return;
      lastSignal.set(k, ms);
      const c = candidates.get(coin);
      candidates.set(coin, { since: c?.since ?? ms, until: ms + TH.candidateMs, score: Math.max(c?.score ?? 0, 100), reason: layer === "pre" ? "сигнал «до импульса»" : "сигнал «подтверждение»" });
      out.push({ coin, layer, branch, minuteMs: ms, entryPrice: entry, metrics: { ...common, layer, checks } });
    };

    // Layer «pre»: no price-rise condition.
    const preChecks = {
      turnover: x15 >= TH.preTurnoverX,
      trades: tradesX15 != null && tradesX15 >= TH.preTradesX,
      netBuy: net15 >= TH.preNetBuy,
      priceFlat: move15 != null && Math.abs(move15) <= TH.preMaxMovePct && (high15 == null || high15 <= TH.preMaxHighPct),
      oi: branch === "quiet" || (oi15Pct != null && oi15Pct >= TH.preActiveOi15Pct),
    };
    if (Object.values(preChecks).every(Boolean)) fire("pre", preChecks);

    // Layer «confirm»: the first minute of the impulse.
    const confChecks = {
      turnover: x1 >= TH.confTurnoverX,
      bigBuys: bbN1 >= TH.confBigBuys,
      jump: jump != null && jump >= TH.confJumpPct,
      flat30: flat30 != null && flat30 <= TH.confFlat30Pct,
      oi: branch === "quiet" || (oi1Pct != null && oi1Pct > 0),
    };
    if (Object.values(confChecks).every(Boolean)) fire("confirm", confChecks);
  }
  for (const [c, v] of candidates) if (v.until < ms) candidates.delete(c);
  return out;
}

export function getCandidates(): { coin: string; since: number; until: number; score: number; reason: string }[] {
  return [...candidates.entries()].map(([coin, v]) => ({ coin, ...v })).sort((a, b) => b.score - a.score);
}

/** High / low / close of a coin's minute from the ring (for outcome tracking). */
export function minuteHLC(coin: string, m: number): { h: number; l: number; c: number } | null {
  const s = coins.get(coin);
  if (!s) return null;
  const c = get(s, m, F.c);
  if (c == null || !(c > 0)) return null;
  return { h: get(s, m, F.h) ?? c, l: get(s, m, F.l) ?? c, c };
}

export function knownCoins(): number {
  return coins.size;
}
