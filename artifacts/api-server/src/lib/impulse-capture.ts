/**
 * Owner 2026-12-24: data of every impulse that our own minute recording cannot hold for all coins, pulled while
 * CoinGlass still serves it, and pushed to GitHub (branch data-live):
 *   cab-live/impulses/<COIN>_<detected UTC>/<file>.jsonl.gz + summary.json
 * Impulses are marked by the recorder (stealth-live/impulse.ts). A mark is captured 2 h after detection (the move and
 * its first pullback are inside), at the latest 36 h after. Window: 48 h before the low of the move → 2 h after
 * detection. Files (same shapes as src/recover-coin.ts):
 *   cg_fut_taker_1m, cg_spot_taker_1m, cg_liq_1m, cg_oi_1m — CoinGlass aggregated, every exchange it covers, 1 min
 *   binance_book_fut / _spot — Binance book each minute (CoinGlass heatmap), ±10 % of the mid (CoinGlass keeps ≤ 3 days)
 *   bybit_bands_fut — Bybit bid / ask USD within ±1/2/5 % (CoinGlass gives the last 1000 minutes only)
 *   llo — large orders of Bybit and Binance (fut, spot) that ended in the window
 * Our own minute trades (all our exchanges) and order books are already in the hourly export; the full Bybit book and
 * trades come from Bybit's archive the next day (archive-bybit.ts takes these coins too).
 * One impulse per run (every 5 min, beside the live archive); a failed capture is retried on the next run.
 */
import { pool } from "@workspace/db";
import { logger } from "./logger.js";
import { cgTimedFetch } from "./cg_latency.js";
import { getNextCgKey } from "./coinglass_keys.js";
import { applyCgAlias } from "./cg-symbol-alias.js";
import { getAggFuturesTakerExchanges } from "./coinglass_taker.js";
import {
  getAllFuturesExchanges,
  getAllSpotExchanges,
} from "./coinglass-exchanges.js";
import { binanceHeatmap, bybitBands } from "./book/coinglass-books.js";
import { lloEnded } from "./book/coinglass-llo.js";
import { getKlinesRange } from "./bingx.js";
import { archiveToken } from "./data-archive.js";
import {
  claim,
  finish,
  gzipCollector,
  line,
  pushFiles,
  release,
} from "./live-archive.js";

const MIN = 60_000;
const HOUR = 3_600_000;
const BEFORE = 48 * HOUR;
const AFTER = 2 * HOUR;
const MAX_AGE = 36 * HOUR;

export const impulseCaptureStatus = {
  lastRun: 0,
  last: null as string | null,
  captured: 0,
  failed: 0,
  lastError: null as string | null,
};

type Row = Record<string, unknown>;
const tms = (v: unknown) => {
  const x = Number(v);
  return x < 1e12 ? x * 1000 : x;
};

async function cg(
  p: string,
  params: Record<string, string>,
  failed: string[],
): Promise<Row[] | null> {
  const key = getNextCgKey();
  if (!key) return null;
  const url = new URL("https://open-api-v4.coinglass.com" + p);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  const res = await cgTimedFetch(
    url.toString(),
    {
      headers: { "CG-API-KEY": key, Accept: "application/json" },
      signal: AbortSignal.timeout(30_000),
    },
    { priority: "low", endpoint: `impulse${p}` },
  );
  const j = (await res.json().catch(() => ({}))) as {
    code?: string;
    msg?: string;
    data?: unknown;
  };
  if (j.code !== "0" || !Array.isArray(j.data)) {
    failed.push(`${p}: ${res.status} ${j.code ?? ""} ${j.msg ?? ""}`.trim());
    return null;
  }
  return j.data as Row[];
}

async function gzRows(rows: unknown[]): Promise<Buffer> {
  const gz = gzipCollector();
  for (let i = 0; i < rows.length; i += 500)
    await gz.write(
      rows
        .slice(i, i + 500)
        .map((r) => line(r as Row))
        .join(""),
    );
  return gz.end();
}

async function capture(
  coin: string,
  detectedAt: number,
  lowAt: number,
  pct: number,
  kind: "impulse" | "control" = "impulse",
  forImpulse: string | null = null,
  onlyTf = false,
): Promise<{
  commit: string;
  files: Record<string, number>;
  failed: string[];
}> {
  const from = lowAt - BEFORE;
  const to = detectedAt + AFTER;
  const inWin = (t: number) => t >= from && t < to;
  const failed: string[] = [];
  const files: Record<string, number> = {};
  const out: { path: string; content: Buffer }[] = [];
  const folder = `cab-live/${kind === "impulse" ? "impulses" : "impulse-controls"}/${coin}_${new Date(detectedAt).toISOString().slice(0, 16).replace(":", "")}`;
  const add = async (name: string, rows: unknown[]) => {
    files[name] = rows.length;
    if (rows.length)
      out.push({
        path: `${folder}/${name}.jsonl.gz`,
        content: await gzRows(rows),
      });
  };

  const sym = applyCgAlias(coin).toUpperCase();
  if (!onlyTf) {
    for (const [name, p, extra] of [
      [
        "cg_fut_taker_1m",
        "/api/futures/aggregated-taker-buy-sell-volume/history",
        { exchange_list: getAggFuturesTakerExchanges() },
      ],
      [
        "cg_spot_taker_1m",
        "/api/spot/aggregated-taker-buy-sell-volume/history",
        { exchange_list: getAllSpotExchanges() },
      ],
      [
        "cg_liq_1m",
        "/api/futures/liquidation/aggregated-history",
        { exchange_list: getAllFuturesExchanges() },
      ],
      ["cg_oi_1m", "/api/futures/open-interest/aggregated-history", {}],
    ] as const) {
      const seen = new Map<number, Row>();
      for (let s = from; s < to; s += 1000 * MIN) {
        const e = Math.min(to, s + 1000 * MIN);
        const rows = await cg(
          p,
          {
            symbol: sym,
            interval: "1m",
            start_time: String(s),
            end_time: String(e),
            limit: "1000",
            ...extra,
          },
          failed,
        ).catch((err) => {
          failed.push(
            `${name}: ${err instanceof Error ? err.message : String(err)}`,
          );
          return null;
        });
        for (const r of rows ?? [])
          if (inWin(tms(r.time))) seen.set(tms(r.time), r);
      }
      await add(
        name,
        [...seen.values()].sort((a, b) => tms(a.time) - tms(b.time)),
      );
    }

    const minutesBack = Math.ceil((Date.now() - from) / MIN) + 5;
    for (const market of ["fut", "spot"] as const) {
      try {
        // Owner 2026-12-25: the whole 3-day heatmap held in memory pushed the bot to 891 MB and the machine ran out of
        // memory (restart 25.12 08:15 UTC, the Bybit night archive died with it). Each page of 100 minutes is cut to
        // ±10 % of the mid right away; only the cut rows are kept.
        const rows: {
          t: number;
          mid: number;
          bids: [number, number][];
          asks: [number, number][];
        }[] = [];
        let end = to;
        for (
          let left = Math.min(minutesBack, 3 * 1440);
          left > 0;
          left -= 100
        ) {
          const part = await binanceHeatmap(coin, market, {
            limit: Math.min(100, left),
            endTime: end,
            timeoutMs: 30_000,
          });
          if (!part || part.length === 0) break;
          for (const b of part) {
            if (!inWin(b.at)) continue;
            // Heatmap levels are not sorted best-first: the best bid is the highest, the best ask the lowest.
            let bb = 0;
            let ba = Infinity;
            for (const l of b.bids ?? []) if (l[0] > bb) bb = l[0];
            for (const l of b.asks ?? []) if (l[0] < ba) ba = l[0];
            const mid =
              bb > 0 && ba < Infinity
                ? (bb + ba) / 2
                : bb || (ba < Infinity ? ba : 0);
            const near = (l: [number, number][] | undefined) =>
              (l ?? []).filter(
                ([px]) => mid > 0 && Math.abs(px / mid - 1) <= 0.1,
              );
            rows.push({
              t: b.at,
              mid,
              bids: near(b.bids as [number, number][]),
              asks: near(b.asks as [number, number][]),
            });
          }
          end = part[0]!.at - 1;
          if (end < from) break;
        }
        const seen = new Set<number>();
        await add(
          `binance_book_${market}`,
          rows
            .filter((r) => (seen.has(r.t) ? false : (seen.add(r.t), true)))
            .sort((x, y) => x.t - y.t),
        );
        if (minutesBack > 3 * 1440)
          failed.push(
            `binance_book_${market}: CoinGlass keeps ≤ 3 days — window start not covered`,
          );
      } catch (e) {
        failed.push(
          `binance_book_${market}: ${e instanceof Error ? e.message : String(e)}`,
        );
      }
    }
    try {
      const bands =
        (await bybitBands(coin, "fut", Math.min(1000, minutesBack))) ?? [];
      await add(
        "bybit_bands_fut",
        bands
          .filter((b) => inWin(b.at))
          .map((b) => ({ t: b.at, bids: b.bandBids, asks: b.bandAsks })),
      );
      if (minutesBack > 1000)
        failed.push(
          "bybit_bands_fut: CoinGlass gives the last 1000 minutes only — earlier part of the window not covered",
        );
    } catch (e) {
      failed.push(
        `bybit_bands_fut: ${e instanceof Error ? e.message : String(e)}`,
      );
    }

    const llo: unknown[] = [];
    for (const exchange of ["Bybit", "Binance"] as const) {
      for (const market of ["fut", "spot"] as const) {
        const ended = await lloEnded(coin, market, exchange, from, to).catch(
          () => null,
        );
        llo.push({
          exchange,
          market,
          ended: ended?.orders ?? null,
          failedPages: ended?.failed ?? null,
        });
      }
    }
    await add("llo", llo);
  }

  // Owner 2026-12-25: Lucy's VSA / Wyckoff / MFI / Williams %R on 15m–1d need long candles with the all-exchange
  // volume: BingX price candles + CoinGlass aggregated taker volume (every exchange it covers), up to 1000 bars each.
  for (const [tf, ms] of [
    ["15m", 15 * MIN],
    ["1h", HOUR],
    ["4h", 4 * HOUR],
  ] as const) {
    try {
      const k = await getKlinesRange(`${coin}-USDT`, tf, to - 1000 * ms, to);
      await add(
        `bingx_klines_${tf}`,
        k.map((x) => ({
          t: x.time,
          o: +x.open,
          h: +x.high,
          l: +x.low,
          c: +x.close,
          v: +x.volume,
        })),
      );
    } catch (e) {
      failed.push(
        `bingx_klines_${tf}: ${e instanceof Error ? e.message : String(e)}`,
      );
    }
    for (const [name, p, extra] of [
      [
        `cg_fut_taker_${tf}`,
        "/api/futures/aggregated-taker-buy-sell-volume/history",
        { exchange_list: getAggFuturesTakerExchanges() },
      ],
      [
        `cg_spot_taker_${tf}`,
        "/api/spot/aggregated-taker-buy-sell-volume/history",
        { exchange_list: getAllSpotExchanges() },
      ],
      [`cg_oi_${tf}`, "/api/futures/open-interest/aggregated-history", {}],
      [
        `cg_liq_${tf}`,
        "/api/futures/liquidation/aggregated-history",
        { exchange_list: getAllFuturesExchanges() },
      ],
    ] as const) {
      const rows = await cg(
        p,
        {
          symbol: sym,
          interval: tf,
          end_time: String(to),
          limit: "1000",
          ...extra,
        },
        failed,
      ).catch((err) => {
        failed.push(
          `${name}: ${err instanceof Error ? err.message : String(err)}`,
        );
        return null;
      });
      await add(
        name,
        (rows ?? []).filter((r) => tms(r.time) < to),
      );
    }
  }

  const summary = {
    kind,
    forImpulse,
    coin,
    pct,
    detectedUtc: new Date(detectedAt).toISOString(),
    lowUtc: new Date(lowAt).toISOString(),
    windowUtc: [new Date(from).toISOString(), new Date(to).toISOString()],
    capturedUtc: new Date().toISOString(),
    files,
    failed,
    note: "Our own minute trades / books of this window: cab-live/<Dubai day>/<hour>/; full Bybit book and trades: cab-live/bybit-archive/<UTC day>.",
  };
  out.push({
    path: `${folder}/${onlyTf ? "summary_tf" : "summary"}.json`,
    content: Buffer.from(JSON.stringify(summary, null, 2)),
  });
  const commit = await pushFiles(
    out,
    kind === "impulse"
      ? `cab-live impulse ${coin} +${pct}% ${summary.detectedUtc}`
      : `cab-live impulse control ${coin} for ${forImpulse}`,
  );
  return { commit, files, failed };
}

// Owner 2026-12-25: impulses of 23.12 11:38 – 24.12 UTC that the recorder could not mark (marking started 24.12 08:47
// UTC, and each restart emptied its 240-minute window), found in our own GitHub minute data by the same rule.
// Captured with no age limit; what CoinGlass no longer serves is listed in each summary's «failed».
const BACKFILL: [coin: string, detected: string, low: string, pct: number][] = [
  ["NULLMASK", "2026-12-23T12:21", "2026-12-23T12:08", 21.3],
  ["RVN", "2026-12-23T13:58", "2026-12-23T12:02", 26.1],
  ["TWO", "2026-12-23T14:39", "2026-12-23T14:04", 21.6],
  ["HOME", "2026-12-23T14:46", "2026-12-23T12:25", 21.2],
  ["GRIFFAIN", "2026-12-23T15:41", "2026-12-23T12:51", 20.1],
  ["TAC", "2026-12-23T15:45", "2026-12-23T12:17", 20.3],
  ["KOMA", "2026-12-23T16:28", "2026-12-23T11:59", 20.6],
  ["ICEBERG", "2026-12-23T17:10", "2026-12-23T12:51", 20.3],
  ["BTW", "2026-12-23T18:50", "2026-12-23T16:22", 20.7],
  ["Q", "2026-12-23T19:10", "2026-12-23T14:09", 21.5],
  ["ETCHY", "2026-12-23T21:02", "2026-12-23T14:00", 24.3],
  ["TOSHI", "2026-12-24T02:30", "2026-12-23T23:23", 21.5],
  ["SKYAI", "2026-12-24T03:14", "2026-12-24T00:58", 20.2],
  ["NAIWA", "2026-12-24T06:07", "2026-12-24T03:12", 21.1],
  ["BMT", "2026-12-24T08:09", "2026-12-24T03:54", 20.2],
  ["ZIL", "2026-12-24T11:15", "2026-12-24T08:02", 20.3],
  ["ARPA", "2026-12-24T13:19", "2026-12-24T09:22", 22.7],
  ["4", "2026-12-24T16:24", "2026-12-24T12:10", 21.0],
];
const iso = (m: string) => new Date(m + ":00.000Z").toISOString();
const backfillNames = new Set(
  BACKFILL.map(([c, d, l, p]) => `impulse:${c}:${iso(d)}:${iso(l)}:${p}`),
);
let backfillInserted = false;

// Owner 2026-12-25: every impulse gets 2 control coins — no impulse within ±3 days, market cap within ×1/3…×3 of the
// impulse coin, recorded in the same minutes — with the same files for the same window, so each measure can be
// compared with coins that did NOT move (cab-live/impulse-controls/). Marker: impctrl:<COIN>:<impulse marker>.
async function queueControls(
  coin: string,
  impulseName: string,
  detectedAt: number,
  lowAt: number,
): Promise<void> {
  const cap = await pool.query(
    `SELECT mcap_usd FROM stealth_live_minutes WHERE coin = $1 AND mcap_usd > 0 AND minute_at >= now() - interval '30 minutes' ORDER BY minute_at DESC LIMIT 1`,
    [coin],
  );
  const mc = Number(cap.rows[0]?.mcap_usd);
  if (!(mc > 0)) return;
  const cand = await pool.query(
    `SELECT DISTINCT ON (m.coin) m.coin FROM stealth_live_minutes m
      WHERE m.market = 'fut' AND m.minute_at >= now() - interval '10 minutes' AND m.by_ex ? 'bingx'
        AND m.mcap_usd BETWEEN $1 AND $2 AND m.coin <> $3 AND m.coin !~ '^NC(SK|CO|SI)'
        AND NOT EXISTS (SELECT 1 FROM neon_recalc_markers k WHERE k.name LIKE 'impulse:' || m.coin || ':%' AND k.applied_at > now() - interval '3 days')
      ORDER BY m.coin, m.minute_at DESC`,
    [mc / 3, mc * 3, coin],
  );
  const pool2 = (cand.rows as { coin: string }[]).map((r) => r.coin);
  for (let i = pool2.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool2[i], pool2[j]] = [pool2[j]!, pool2[i]!];
  }
  for (const c of pool2.slice(0, 2)) {
    await pool.query(
      `INSERT INTO neon_recalc_markers (name) VALUES ($1) ON CONFLICT (name) DO NOTHING`,
      [`impctrl:${c}:${impulseName}`],
    );
  }
  void detectedAt;
  void lowAt;
}

async function runControls(): Promise<boolean> {
  const marks = await pool.query(
    `SELECT name FROM neon_recalc_markers WHERE name LIKE 'impctrl:%' AND name NOT LIKE '%:done' AND applied_at > now() - interval '7 days' ORDER BY applied_at ASC LIMIT 50`,
  );
  for (const { name } of marks.rows as { name: string }[]) {
    const m =
      /^impctrl:([^:]+):(impulse:[^:]+:(\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z):(\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z):[\d.]+)$/.exec(
        name,
      );
    if (!m) continue;
    const marker = `capture:${name}`;
    if (!(await claim(marker))) continue;
    try {
      const r = await capture(
        m[1]!,
        Date.parse(m[3]!),
        Date.parse(m[4]!),
        0,
        "control",
        m[2]!,
      );
      await finish(marker);
      logger.info(
        { control: name, commit: r.commit, files: r.files, failed: r.failed },
        "Impulse capture: control pushed to GitHub",
      );
    } catch (err) {
      await release(marker);
      logger.error(
        { err, control: name },
        "Impulse capture: control failed (will retry)",
      );
    }
    return true;
  }
  return false;
}

let running = false;

export async function runImpulseCapture(now = Date.now()): Promise<void> {
  if (running) return;
  if (
    process.env.REPLIT_DEPLOYMENT !== "1" &&
    process.env.NODE_ENV !== "production"
  )
    return;
  if (!(await archiveToken())) return;
  running = true;
  impulseCaptureStatus.lastRun = now;
  try {
    if (!backfillInserted) {
      for (const name of backfillNames)
        await pool.query(
          `INSERT INTO neon_recalc_markers (name) VALUES ($1) ON CONFLICT (name) DO NOTHING`,
          [name],
        );
      backfillInserted = true;
    }
    // Owner 2026-12-25: impulses captured before the 15m–4h candles and the controls were added get both once.
    const tfDone = await pool.query(
      `SELECT c.name FROM neon_recalc_markers c
        WHERE c.name LIKE 'capture:impulse:%:done'
          AND NOT EXISTS (SELECT 1 FROM neon_recalc_markers t WHERE t.name = 'tf' || substr(c.name, 8))
        ORDER BY c.applied_at ASC LIMIT 1`,
    );
    const old1 = (tfDone.rows[0] as { name?: string } | undefined)?.name;
    if (old1) {
      const name = old1.slice("capture:".length, -":done".length);
      const m =
        /^impulse:([^:]+):(\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z):(\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z):([\d.]+)$/.exec(
          name,
        );
      const tfMarker = "tf" + old1.slice("capture".length);
      if (m && (await claim(tfMarker.replace(/:done$/, "")))) {
        try {
          await capture(
            m[1]!,
            Date.parse(m[2]!),
            Date.parse(m[3]!),
            Number(m[4]),
            "impulse",
            null,
            true,
          );
          await finish(tfMarker.replace(/:done$/, ""));
          await queueControls(
            m[1]!,
            name,
            Date.parse(m[2]!),
            Date.parse(m[3]!),
          );
          logger.info(
            { impulse: name },
            "Impulse capture: 15m–4h candles + controls added to an earlier impulse",
          );
        } catch (err) {
          await release(tfMarker.replace(/:done$/, ""));
          logger.error(
            { err, impulse: name },
            "Impulse capture: candles for an earlier impulse failed (will retry)",
          );
        }
        return;
      }
    }
    const marks = await pool.query(
      `SELECT name FROM neon_recalc_markers
        WHERE name LIKE 'impulse:%' AND applied_at > now() - interval '7 days'
        ORDER BY applied_at ASC LIMIT 500`,
    );
    for (const { name } of marks.rows as { name: string }[]) {
      // name = impulse:COIN:<iso>:<iso>:<pct>; ISO strings hold «:» too, so it is parsed by pattern.
      const m =
        /^impulse:([^:]+):(\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z):(\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z):([\d.]+)$/.exec(
          name,
        );
      if (!m) continue;
      const detectedAt = Date.parse(m[2]!);
      if (
        now < detectedAt + AFTER ||
        (now > detectedAt + MAX_AGE && !backfillNames.has(name))
      )
        continue;
      const marker = `capture:${name}`;
      if (!(await claim(marker))) continue;
      try {
        const r = await capture(
          m[1]!,
          detectedAt,
          Date.parse(m[3]!),
          Number(m[4]),
        );
        await finish(marker);
        await finish(`tf:${name}`); // this capture already holds the 15m–4h candles
        await queueControls(m[1]!, name, detectedAt, Date.parse(m[3]!));
        impulseCaptureStatus.captured++;
        impulseCaptureStatus.last = name;
        logger.info(
          { impulse: name, commit: r.commit, files: r.files, failed: r.failed },
          "Impulse capture: pushed to GitHub",
        );
      } catch (err) {
        await release(marker);
        impulseCaptureStatus.failed++;
        impulseCaptureStatus.lastError =
          err instanceof Error ? err.message : String(err);
        logger.error(
          { err, impulse: name },
          "Impulse capture failed (will retry)",
        );
      }
      return; // one impulse per run
    }
    await runControls();
  } finally {
    running = false;
  }
}
