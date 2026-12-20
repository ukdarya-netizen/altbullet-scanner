/**
 * Stealth live: order book of the candidates, once a minute, on every exchange and market where the coin trades
 * (REST depth snapshots: deepest public book of each exchange). Per snapshot: mid, spread, bid / ask USD within
 * ±0.1 / 0.5 / 1 / 2 / 5 %, how far the returned book reaches, and the large limit orders — every level at or above
 * the coin's large-order size = the larger of 0.01% of market cap and 5% of its normal hourly turnover (direct
 * exchanges); without a cap only the turnover part. Snapshots start right at the minute close, all exchanges in
 * parallel; the fetch time of each snapshot is kept (extra.at).
 *
 * Large orders are compared with the previous minute's snapshot of the same exchange and market:
 *   placed     a new large level;
 *   filled     a large level gone (or cut by more than half) and the exchange traded through its price between the
 *              two snapshots;
 *   cancelled  gone without trades at its price (removed by its owner).
 * Limits: a minute snapshot does not see orders placed and removed inside the same minute.
 */
import type { Depth, Inst, Level } from "./exchanges.js";
import { ADAPTERS } from "./exchanges.js";
import { toUsd } from "./exchanges.js";
import { takeRange } from "./feeds.js";
import type { BookRow } from "./store.js";

export const BANDS = [0.1, 0.5, 1, 2, 5];
export const BIG_LEVEL_PCT_MCAP = 0.01;
export const BIG_LEVEL_PCT_HOURLY_TURNOVER = 5;
const PER_EXCHANGE_PARALLEL = 2;
const DEPTH_TIMEOUT_MS = 9_000;

interface Snap {
  big: Map<string, number>; // `${side}|${price}` → usd
}
const prev = new Map<string, Snap>();

const adapterOf = (i: Inst) => ADAPTERS.find((a) => a.ex === i.ex && a.market === i.market);

function withTimeout<T>(p: Promise<T>, ms: number): Promise<T> {
  return Promise.race([p, new Promise<T>((_, rej) => setTimeout(() => rej(new Error("timeout")), ms))]);
}

export interface BookStats {
  requests: number;
  ok: number;
  failed: Record<string, number>;
}

function analyse(inst: Inst, d: Depth, bigUsd: number, traded: { h: number; l: number } | null): Omit<BookRow, "coin" | "market" | "ex"> {
  const conv = (ls: Level[]) => ls.map(([p, q]) => [toUsd(p, inst.quote), q] as Level).filter(([p]) => p > 0);
  const bids = conv(d.bids).sort((a, b) => b[0] - a[0]);
  const asks = conv(d.asks).sort((a, b) => a[0] - b[0]);
  const bb = bids[0]?.[0];
  const ba = asks[0]?.[0];
  if (!bb || !ba || ba <= bb) return { mid: null, spreadBps: null, bands: null, orders: null, extra: { empty: true } };
  const mid = (bb + ba) / 2;
  const b: number[] = [];
  const a: number[] = [];
  for (const band of BANDS) {
    const lo = mid * (1 - band / 100);
    const hi = mid * (1 + band / 100);
    let sb = 0;
    let sa = 0;
    for (const [p, q] of bids) if (p >= lo) sb += p * q;
    for (const [p, q] of asks) if (p <= hi) sa += p * q;
    b.push(Math.round(sb));
    a.push(Math.round(sa));
  }
  const reachBid = ((mid - bids[bids.length - 1]![0]) / mid) * 100;
  const reachAsk = ((asks[asks.length - 1]![0] - mid) / mid) * 100;

  // Large levels and their changes against the previous snapshot.
  const key = `${inst.ex}|${inst.market}|${inst.coin}`;
  const big = new Map<string, number>();
  const standing = { bid: [0, 0], ask: [0, 0] } as Record<"bid" | "ask", [number, number]>;
  let ladderBid = 0;
  let ladderAsk = 0;
  const placed: [string, number, number, number][] = [];
  for (const [side, ls] of [["bid", bids], ["ask", asks]] as const) {
    for (const [p, q] of ls) {
      const usd = p * q;
      if (usd < bigUsd) continue;
      const k = `${side}|${p}`;
      big.set(k, usd);
      standing[side][0]++;
      standing[side][1] += usd;
      const dist = (Math.abs(p - mid) / mid) * 100;
      if (dist <= 2) side === "bid" ? ladderBid++ : ladderAsk++;
    }
  }
  const old = prev.get(key);
  const filled: [string, number, number, number][] = [];
  const cancelled: [string, number, number, number][] = [];
  if (old) {
    for (const [k, usd] of big) {
      if (!old.big.has(k)) {
        const [side, ps] = k.split("|") as [string, string];
        const p = Number(ps);
        placed.push([side, p, Math.round(usd), Math.round((Math.abs(p - mid) / mid) * 10000) / 100]);
      }
    }
    for (const [k, usd] of old.big) {
      const now = big.get(k);
      if (now != null && now >= usd * 0.5) continue;
      const [side, ps] = k.split("|") as [string, string];
      const p = Number(ps);
      const gone = Math.round(usd - (now ?? 0));
      const dist = Math.round((Math.abs(p - mid) / mid) * 10000) / 100;
      const hit = traded != null && (side === "bid" ? traded.l <= p : traded.h >= p);
      (hit ? filled : cancelled).push([side, p, gone, dist]);
    }
  }
  prev.set(key, { big });
  return {
    mid,
    spreadBps: Math.round(((ba - bb) / mid) * 1e5) / 10,
    bands: { b, a, reach: [Math.round(reachBid * 100) / 100, Math.round(reachAsk * 100) / 100], lv: [bids.length, asks.length] },
    orders: {
      bigUsd: Math.round(bigUsd),
      standing,
      ladder: [ladderBid, ladderAsk],
      placed: placed.slice(0, 50),
      filled: filled.slice(0, 50),
      cancelled: cancelled.slice(0, 50),
      firstSnapshot: !old,
    },
    extra: { at: Date.now() },
  };
}

/**
 * Snapshots the books of `coins` on all their instruments.
 */
export async function bookMinute(
  coins: { coin: string; bigUsd: number }[],
  instsByCoin: Map<string, Inst[]>,
  stats: BookStats,
): Promise<BookRow[]> {
  const jobsByEx = new Map<string, { inst: Inst; bigUsd: number }[]>();
  for (const c of coins) {
    for (const inst of instsByCoin.get(c.coin) ?? []) {
      const k = `${inst.ex}|${inst.market}`;
      const l = jobsByEx.get(k) ?? [];
      l.push({ inst, bigUsd: c.bigUsd });
      jobsByEx.set(k, l);
    }
  }
  const rows: BookRow[] = [];
  await Promise.all(
    [...jobsByEx.values()].map(async (jobs) => {
      let i = 0;
      const worker = async () => {
        while (i < jobs.length) {
          const { inst, bigUsd } = jobs[i++]!;
          const ad = adapterOf(inst);
          if (!ad) continue;
          stats.requests++;
          try {
            const d = await withTimeout(ad.depth(inst), DEPTH_TIMEOUT_MS);
            if (!d) throw new Error("empty");
            // Traded range of this exchange and market since its previous snapshot (filled vs cancelled).
            const r = analyse(inst, d, bigUsd, takeRange(inst.ex, inst.market, inst.coin));
            rows.push({ coin: inst.coin, market: inst.market, ex: inst.ex, ...r });
            stats.ok++;
          } catch {
            const k = `${inst.ex}/${inst.market}`;
            stats.failed[k] = (stats.failed[k] ?? 0) + 1;
          }
        }
      };
      await Promise.all(Array.from({ length: PER_EXCHANGE_PARALLEL }, worker));
    }),
  );
  return rows;
}

/** Forgets previous snapshots of coins that left the candidate list (their next snapshot starts fresh). */
export function forgetBooks(keep: Set<string>): void {
  for (const k of [...prev.keys()]) if (!keep.has(k.split("|")[2]!)) prev.delete(k);
}
