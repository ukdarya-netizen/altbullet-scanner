/**
 * Order book metrics (owner 2026-12-20) — replace the old single-number OB (CoinGlass bid/ask ratio, BingX 20-level
 * ratio) everywhere: signals, snapshots, dashboards, Telegram.
 *
 * Inputs are per-source books from every exchange we can reach (CCXT, all reachable exchanges; Binance through the
 * CoinGlass heatmap = full book per price level; Bybit through CoinGlass ±range bands only). Spot and futures stay
 * separate per source; the «total» sums all sources fetched inside one ±30 s window.
 *
 * Per source: mid, spread, bid USD within −0.5/−1/−2/−5 % and ask USD within +0.5/+1/+2/+5 %, how far the book
 * reaches, large levels (≥ bigUsd = larger of 0.01% of market cap and 5% of the coin's normal hourly turnover) per
 * side within ±5 %, ladders (≥ 3 large levels on one side within 2 %), the largest ask wall and bid wall within ±5 %
 * (distance % and USD). Every USD amount is also given as % of market cap and in minutes of normal turnover.
 */
export const BOOK_BANDS = [0.5, 1, 2, 5] as const;
export const BIG_LEVEL_PCT_MCAP = 0.01;
export const BIG_LEVEL_PCT_HOURLY_TURNOVER = 5;
export const LADDER_MIN_LEVELS = 3;
export const LADDER_WITHIN_PCT = 2;
export const SAME_WINDOW_MS = 30_000;

export type Lv = [number, number]; // [price USD, quantity in coins]

export interface SourceBook {
  ex: string;
  market: "spot" | "fut";
  /** "levels" = full book per price (CCXT, Binance heatmap); "bands" = only ±range sums (Bybit via CoinGlass). */
  kind: "levels" | "bands";
  via: "ccxt" | "rest" | "coinglass-heatmap" | "coinglass-bands" | "live";
  at: number;
  bids?: Lv[];
  asks?: Lv[];
  /** For kind "bands": range % → USD. */
  bandBids?: Record<string, number | null>;
  bandAsks?: Record<string, number | null>;
}

export interface SourceMetrics {
  ex: string;
  market: "spot" | "fut";
  kind: "levels" | "bands";
  via: string;
  at: number;
  mid: number | null;
  spreadBps: number | null;
  bids: Record<string, number | null>;
  asks: Record<string, number | null>;
  reachBidPct: number | null;
  reachAskPct: number | null;
  levels: [number, number] | null;
  bigBid: [number, number] | null;
  bigAsk: [number, number] | null;
  ladderBid: boolean | null;
  ladderAsk: boolean | null;
  wallAsk: { distPct: number; usd: number } | null;
  wallBid: { distPct: number; usd: number } | null;
}

export interface BookSnapshot {
  v: "book-v1";
  at: number;
  coin: string;
  mcapUsd: number | null;
  /** Normal minute turnover (USD) used for «minutes of turnover»; its source. */
  minuteUsd: number | null;
  minuteSource: string | null;
  bigUsd: number;
  /** Sources asked / answered in time / failed (with reason). */
  asked: number;
  answered: number;
  failed: Record<string, string>;
  sources: SourceMetrics[];
  total: {
    bids: Record<string, number>;
    asks: Record<string, number>;
    bidsPctCap: Record<string, number | null>;
    asksPctCap: Record<string, number | null>;
    bidsMinutes: Record<string, number | null>;
    asksMinutes: Record<string, number | null>;
    bigBid: [number, number];
    bigAsk: [number, number];
    ladderBid: number;
    ladderAsk: number;
    wallAsk: {
      ex: string;
      distPct: number;
      usd: number;
      pctCap: number | null;
    } | null;
    wallBid: {
      ex: string;
      distPct: number;
      usd: number;
      pctCap: number | null;
    } | null;
    /** Share of each source in the ±2 % depth (bids + asks), %. */
    share2: Record<string, number>;
    /** Sources left out of the total (outside the ±30 s window). */
    outOfWindow: string[];
  };
  /** Last 15 minutes from the minute book record (only coins being recorded). */
  dyn15?: {
    minutes: number;
    placed: [number, number];
    filled: [number, number];
    cancelled: [number, number];
    asks2ChangePct: number | null;
    bids2ChangePct: number | null;
  } | null;
  /** True once the slow sources (CoinGlass) were added after the quick part. */
  complete: boolean;
}

const r2 = (v: number) => Math.round(v * 100) / 100;
const r6 = (v: number) => Math.round(v * 1e6) / 1e6;

export function bigLevelUsd(
  mcapUsd: number | null,
  minuteUsd: number | null,
): number {
  const byCap =
    mcapUsd && mcapUsd > 0 ? (mcapUsd * BIG_LEVEL_PCT_MCAP) / 100 : 0;
  const byTurnover =
    minuteUsd && minuteUsd > 0
      ? (minuteUsd * 60 * BIG_LEVEL_PCT_HOURLY_TURNOVER) / 100
      : 0;
  return Math.max(byCap, byTurnover) || 5_000;
}

export function sourceMetrics(b: SourceBook, bigUsd: number): SourceMetrics {
  const base: SourceMetrics = {
    ex: b.ex,
    market: b.market,
    kind: b.kind,
    via: b.via,
    at: b.at,
    mid: null,
    spreadBps: null,
    bids: {},
    asks: {},
    reachBidPct: null,
    reachAskPct: null,
    levels: null,
    bigBid: null,
    bigAsk: null,
    ladderBid: null,
    ladderAsk: null,
    wallAsk: null,
    wallBid: null,
  };
  if (b.kind === "bands") {
    for (const band of BOOK_BANDS) {
      base.bids[band] = b.bandBids?.[band] ?? null;
      base.asks[band] = b.bandAsks?.[band] ?? null;
    }
    return base;
  }
  const bids = (b.bids ?? [])
    .filter(([p, q]) => p > 0 && q > 0)
    .sort((x, y) => y[0] - x[0]);
  const asks = (b.asks ?? [])
    .filter(([p, q]) => p > 0 && q > 0)
    .sort((x, y) => x[0] - y[0]);
  const bb = bids[0]?.[0];
  const ba = asks[0]?.[0];
  if (!bb || !ba || ba <= bb) return base;
  const mid = (bb + ba) / 2;
  base.mid = mid;
  base.spreadBps = r2(((ba - bb) / mid) * 1e4);
  for (const band of BOOK_BANDS) {
    const lo = mid * (1 - band / 100);
    const hi = mid * (1 + band / 100);
    let sb = 0;
    let sa = 0;
    for (const [p, q] of bids) if (p >= lo) sb += p * q;
    for (const [p, q] of asks) if (p <= hi) sa += p * q;
    base.bids[band] = Math.round(sb);
    base.asks[band] = Math.round(sa);
  }
  base.reachBidPct = r2(((mid - bids[bids.length - 1]![0]) / mid) * 100);
  base.reachAskPct = r2(((asks[asks.length - 1]![0] - mid) / mid) * 100);
  base.levels = [bids.length, asks.length];
  const big = (ls: Lv[], side: "bid" | "ask") => {
    let n = 0;
    let usd = 0;
    let ladder = 0;
    let wall: { distPct: number; usd: number } | null = null;
    for (const [p, q] of ls) {
      const dist = (Math.abs(p - mid) / mid) * 100;
      if (dist > 5) break;
      const u = p * q;
      if (!wall || u > wall.usd)
        wall = {
          distPct: r2(side === "ask" ? dist : -dist),
          usd: Math.round(u),
        };
      if (u < bigUsd) continue;
      n++;
      usd += u;
      if (dist <= LADDER_WITHIN_PCT) ladder++;
    }
    return {
      n,
      usd: Math.round(usd),
      ladder: ladder >= LADDER_MIN_LEVELS,
      wall,
    };
  };
  const bB = big(bids, "bid");
  const bA = big(asks, "ask");
  base.bigBid = [bB.n, bB.usd];
  base.bigAsk = [bA.n, bA.usd];
  base.ladderBid = bB.ladder;
  base.ladderAsk = bA.ladder;
  base.wallBid = bB.wall;
  base.wallAsk = bA.wall;
  return base;
}

export function buildSnapshot(
  coin: string,
  books: SourceBook[],
  ctx: {
    mcapUsd: number | null;
    minuteUsd: number | null;
    minuteSource: string | null;
    asked: number;
    failed: Record<string, string>;
    complete: boolean;
  },
): BookSnapshot {
  const bigUsd = bigLevelUsd(ctx.mcapUsd, ctx.minuteUsd);
  const sources = books.map((b) => sourceMetrics(b, bigUsd));
  // The total takes sources inside one ±30 s window around the newest snapshot.
  const newest = Math.max(0, ...sources.map((s) => s.at));
  const inWin = sources.filter((s) => newest - s.at <= SAME_WINDOW_MS);
  const outOfWindow = sources
    .filter((s) => newest - s.at > SAME_WINDOW_MS)
    .map((s) => `${s.ex}/${s.market}`);
  const bids: Record<string, number> = {};
  const asks: Record<string, number> = {};
  for (const band of BOOK_BANDS) {
    bids[band] = 0;
    asks[band] = 0;
    for (const s of inWin) {
      bids[band] += s.bids[band] ?? 0;
      asks[band] += s.asks[band] ?? 0;
    }
  }
  const capPct = (u: number) =>
    ctx.mcapUsd && ctx.mcapUsd > 0 ? r6((u / ctx.mcapUsd) * 100) : null;
  const minutes = (u: number) =>
    ctx.minuteUsd && ctx.minuteUsd > 0 ? r2(u / ctx.minuteUsd) : null;
  const map = (o: Record<string, number>, f: (u: number) => number | null) =>
    Object.fromEntries(Object.entries(o).map(([k, v]) => [k, f(v)]));
  let wallAsk: BookSnapshot["total"]["wallAsk"] = null;
  let wallBid: BookSnapshot["total"]["wallBid"] = null;
  const bigBid: [number, number] = [0, 0];
  const bigAsk: [number, number] = [0, 0];
  let ladderBid = 0;
  let ladderAsk = 0;
  const share2: Record<string, number> = {};
  const tot2 = bids[2]! + asks[2]!;
  for (const s of inWin) {
    const k = `${s.ex}/${s.market}`;
    if (s.wallAsk && (!wallAsk || s.wallAsk.usd > wallAsk.usd))
      wallAsk = { ex: k, ...s.wallAsk, pctCap: capPct(s.wallAsk.usd) };
    if (s.wallBid && (!wallBid || s.wallBid.usd > wallBid.usd))
      wallBid = { ex: k, ...s.wallBid, pctCap: capPct(s.wallBid.usd) };
    if (s.bigBid) {
      bigBid[0] += s.bigBid[0];
      bigBid[1] += s.bigBid[1];
    }
    if (s.bigAsk) {
      bigAsk[0] += s.bigAsk[0];
      bigAsk[1] += s.bigAsk[1];
    }
    if (s.ladderBid) ladderBid++;
    if (s.ladderAsk) ladderAsk++;
    if (tot2 > 0)
      share2[k] = r2((((s.bids[2] ?? 0) + (s.asks[2] ?? 0)) / tot2) * 100);
  }
  return {
    v: "book-v1",
    at: newest || Date.now(),
    coin,
    mcapUsd: ctx.mcapUsd,
    minuteUsd: ctx.minuteUsd,
    minuteSource: ctx.minuteSource,
    bigUsd: Math.round(bigUsd),
    asked: ctx.asked,
    answered: sources.length,
    failed: ctx.failed,
    sources,
    total: {
      bids,
      asks,
      bidsPctCap: map(bids, capPct),
      asksPctCap: map(asks, capPct),
      bidsMinutes: map(bids, minutes),
      asksMinutes: map(asks, minutes),
      bigBid,
      bigAsk,
      ladderBid,
      ladderAsk,
      wallAsk,
      wallBid,
      share2,
      outOfWindow,
    },
    complete: ctx.complete,
  };
}

const fmtPct = (v: number) =>
  v >= 0.1 ? v.toFixed(2) : v >= 0.001 ? v.toFixed(3) : v.toFixed(4);

/**
 * One Telegram line (plain text) instead of the old «OB 1.23x»:
 * «📚 Стакан ±2% (7 бирж): аски 0.012% капы · биды 0.020% · плита продажи +1.4% (0.008%)».
 * Without a market cap: minutes of normal turnover. Null when no source answered.
 */
export function formatBookLine(
  b: BookSnapshot | null | undefined,
): string | null {
  if (!b || b.answered === 0) return null;
  const t = b.total;
  // Sources inside the total's ±30 s window (the ones the numbers are summed over).
  const n = b.sources.length - t.outOfWindow.length;
  const head = `📚 Стакан ±2% (${n} ${n === 1 ? "биржа" : n < 5 ? "биржи" : "бирж"})`;
  let a: string;
  let d: string;
  if (t.asksPctCap["2"] != null && t.bidsPctCap["2"] != null) {
    a = `аски ${fmtPct(t.asksPctCap["2"]!)}% капы`;
    d = `биды ${fmtPct(t.bidsPctCap["2"]!)}%`;
  } else if (t.asksMinutes["2"] != null && t.bidsMinutes["2"] != null) {
    a = `аски ${Math.round(t.asksMinutes["2"]!)} мин оборота`;
    d = `биды ${Math.round(t.bidsMinutes["2"]!)} мин`;
  } else return null;
  const wall =
    t.wallAsk && t.wallAsk.usd >= b.bigUsd
      ? ` · плита продажи +${t.wallAsk.distPct.toFixed(1)}%${t.wallAsk.pctCap != null ? ` (${fmtPct(t.wallAsk.pctCap)}%)` : ""}`
      : "";
  return `${head}: ${a} · ${d}${wall}`;
}

/** Short dashboard value: asks / bids within ±2 % as % of cap (or minutes of turnover). */
export function bookShort(b: BookSnapshot | null | undefined): {
  asks2PctCap: number | null;
  bids2PctCap: number | null;
  asks2Min: number | null;
  bids2Min: number | null;
  sources: number;
} | null {
  if (!b) return null;
  return {
    asks2PctCap: b.total.asksPctCap["2"] ?? null,
    bids2PctCap: b.total.bidsPctCap["2"] ?? null,
    asks2Min: b.total.asksMinutes["2"] ?? null,
    bids2Min: b.total.bidsMinutes["2"] ?? null,
    sources: b.sources.length - b.total.outOfWindow.length,
  };
}

/** Compact Telegram part (for the length-limited signal format): «Стакан±2% а 0.012% / б 0.020% капы». */
export function formatBookCompact(
  b: BookSnapshot | null | undefined,
): string | null {
  if (!b || b.answered === 0) return null;
  const t = b.total;
  if (t.asksPctCap["2"] != null && t.bidsPctCap["2"] != null)
    return `Стакан±2% а ${fmtPct(t.asksPctCap["2"]!)}% / б ${fmtPct(t.bidsPctCap["2"]!)}% капы`;
  if (t.asksMinutes["2"] != null && t.bidsMinutes["2"] != null)
    return `Стакан±2% а ${Math.round(t.asksMinutes["2"]!)} / б ${Math.round(t.bidsMinutes["2"]!)} мин оборота`;
  return null;
}
